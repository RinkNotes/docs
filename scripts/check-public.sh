#!/bin/bash
# check-public.sh: run before every push of docs-site/ to the public RinkNotes/docs repo.
#
#   docs-site/scripts/check-public.sh                  (from anywhere in the Lineups repo)
#   docs-site/scripts/check-public.sh --commit <hash>  the one commit a push will send, made on top of docs/main
#
# It builds exactly what `git subtree push --prefix docs-site docs main` would send (git subtree split),
# or, with --commit, takes the commit given, and fails on any of these, in any file of any commit it would
# send, and in those commits' messages and author and committer lines:
#   OUTSIDE   a symlink or submodule (something that points outside docs-site/), or a split tree that
#             isn't HEAD:docs-site
#   VIDEO     a video file (by name or by its first bytes), or a path into the footage folder
#   SECRET    the shape of a key, token or private key
#   EMAIL     an email address other than rinknotes@wispera.ai (the one exception: Anthropic's noreply
#             address in a Co-Authored-By trailer, in commit messages only)
#   TESTFLIGHT a link to TestFlight's join pages (they live only in the tester guides on rinknotes.app)
#   REAL      a name on the private list of real names: RINKNOTES_REAL_NAMES, by default
#             debug/real-names.txt in the Lineups checkout (never in docs-site/). With no list, REAL isn't
#             checked and it says so (the user, 2026-12-09: the list can't be found; as check.mjs does);
#             every other check still runs.
#
# It sends nothing, and makes no branch or ref. Exit 0 means clean.
#
# It checks the folder above scripts/, wherever that is: docs-site/ at the top of the Lineups repo today,
# lineups/docs-site/ in the monorepo. There subtree split can't make the push (the folder's history
# starts at the move, with no parent on docs/main), so a push is one commit, made with git commit-tree
# on top of docs/main and checked with --commit (videoStream docs/system/MONOREPO.md §4.1, F5).

set -uo pipefail
export LC_ALL=C

# The folder checked, from the top of the repo: docs-site today, lineups/docs-site in the monorepo. The
# names list is beside it in either layout (debug/ or lineups/debug/ in the main checkout).
here=$(cd "$(dirname "$0")/.." && pwd -P) || exit 2
PREFIX=$(git -C "$here" rev-parse --show-prefix) || exit 2
PREFIX=${PREFIX%/}
top=$(git -C "$here" rev-parse --show-toplevel) || exit 2
cd "$top" || exit 2
common=$(git rev-parse --path-format=absolute --git-common-dir)
names=${RINKNOTES_REAL_NAMES:-"$common/../${PREFIX%docs-site}debug/real-names.txt"}

push=
case "${1:-}" in
  "") ;;
  --commit)
    [[ $# -eq 2 ]] || { echo "usage: check-public.sh [--commit <hash>]"; exit 2; }
    push=$(git rev-parse -q --verify "$2^{commit}") || { echo "check-public: no commit $2"; exit 2; } ;;
  *) echo "usage: check-public.sh [--commit <hash>]"; exit 2 ;;
esac

# Problems go to a file, so a check run inside a pipeline (a subshell) still counts.
found=$(mktemp -t check-public-found) || exit 2
seen=$(mktemp -t check-public-seen) || exit 2
trap 'rm -f "$found" "$seen"' EXIT
fail() { echo "[$1] $2" | tee -a "$found"; }

if [[ ! -s "$names" ]]; then
  echo "warn: no private list of real names at $names; REAL isn't checked (one name per line, outside docs-site/)"
  names=/dev/null
fi

if [[ -n "$(git status --porcelain -- "$PREFIX")" ]]; then
  echo "note: $PREFIX/ has uncommitted changes. They aren't pushed, and weren't checked."
fi

if [[ -n "$push" ]]; then
  split=$push
elif [[ "$PREFIX" != docs-site ]]; then
  echo "check-public: $PREFIX/ isn't at the top of the repo, so git subtree split can't make the push. Make the"
  echo "one commit a push sends, on top of docs/main and authored as rinknotes@wispera.ai, then check it:"
  echo "  git fetch docs main"
  echo "  c=\$(git commit-tree \"\$(git rev-parse HEAD:$PREFIX)\" -p FETCH_HEAD -m '<the docs change, in a line>')"
  echo "  $PREFIX/scripts/check-public.sh --commit \"\$c\""
  exit 2
else
  split=$(git subtree split --prefix "$PREFIX" HEAD 2>/dev/null) || { echo "[OUTSIDE] git subtree split failed"; exit 1; }
fi
if [[ "$(git rev-parse "$split^{tree}")" != "$(git rev-parse "HEAD:$PREFIX")" ]]; then
  fail OUTSIDE "the tree to push isn't HEAD:$PREFIX"
fi

# Patterns. Each is written so that it doesn't match its own text here.
secret_re='(sk|rk|pk)_(live|test)_[A-Za-z0-9]{8,}|whsec_[A-Za-z0-9+/=]{16,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|AKIA[0-9A-Z]{16}|gh[pousr]_[A-Za-z0-9]{30,}|xox[abprs]-[A-Za-z0-9-]{10,}|eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}|AIza[0-9A-Za-z_-]{35}|(secret|token|api[_-]?key|password|passwd)["'"'"']?[[:space:]]*[:=][[:space:]]*["'"'"'][A-Za-z0-9+/=_-]{16,}'
email_re='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'
tf_re='testflight\.apple\.com'
video_name_re='\.(mp4|m4v|mov|avi|mkv|webm|hevc|3gp|mts|m2ts|insv|lrv)$'

scan_text() { # $1 where, stdin: text
  local where=$1 text
  text=$(cat)
  grep -Eq "$secret_re" <<<"$text" && fail SECRET "$where"
  grep -q 'video''Projects' <<<"$text" && fail VIDEO "$where: a footage folder's path"
  grep -Eiq "$tf_re" <<<"$text" && fail TESTFLIGHT "$where"
  local e
  while read -r e; do
    [[ -z "$e" || "$e" == "rinknotes@wispera.ai" ]] && continue
    fail EMAIL "$where: $e"
  done < <(grep -Eo "$email_re" <<<"$text" | sort -u)
  local n
  while IFS= read -r n; do
    [[ -z "$n" || "$n" == \#* ]] && continue
    grep -Fqi -- "$n" <<<"$text" && fail REAL "$where: a name on the private list"
  done < "$names"
}

# Commits already on the public repo (the docs remote's main) are public already, so only the ones a push would
# add are checked. Without that ref, every commit is checked (D674).
if git rev-parse -q --verify refs/remotes/docs/main >/dev/null; then
  commits=$(git rev-list "$split" --not refs/remotes/docs/main)
else
  commits=$(git rev-list "$split")
fi
count=0
for c in $commits; do
  count=$((count + 1))
  short=${c:0:9}
  for who in "$(git log -1 --format='%ae' "$c")" "$(git log -1 --format='%ce' "$c")"; do
    [[ "$who" == "rinknotes@wispera.ai" ]] || fail EMAIL "commit $short: author or committer $who"
  done
  git log -1 --format='%an%n%cn%n%B' "$c" | grep -v '^Co-Authored-By: .*<noreply@anthropic\.com>$' | scan_text "commit $short's message"
  while read -r mode type sha path; do
    case "$mode" in
      120000) fail OUTSIDE "commit $short: $path is a symlink"; continue ;;
      160000) fail OUTSIDE "commit $short: $path is a submodule"; continue ;;
    esac
    [[ "$type" == blob ]] || continue
    grep -qx "$sha" "$seen" && continue
    echo "$sha" >> "$seen"
    shopt -s nocasematch
    [[ "$path" =~ $video_name_re ]] && fail VIDEO "$path (commit $short): a video file"
    shopt -u nocasematch
    head4=$(git cat-file -p "$sha" | head -c 12 | xxd -p | tr -d '\n')
    [[ "${head4:8:8}" == "66747970" ]] && fail VIDEO "$path (commit $short): starts like an MP4 or MOV"
    [[ "${head4:0:8}" == "1a45dfa3" ]] && fail VIDEO "$path (commit $short): starts like a WebM or MKV"
    git cat-file -p "$sha" | scan_text "$path (commit $short)"
  done < <(git ls-tree -r --full-tree "$c")
done

files=$(git ls-tree -r --name-only "$split" | wc -l | tr -d ' ')
echo "checked $count commit(s) and $(wc -l < "$seen" | tr -d ' ') file version(s); $files file(s) in the tree that would be pushed"
problems=$(wc -l < "$found" | tr -d ' ')
if (( problems )); then
  echo "check-public: $problems problem(s). Nothing may be pushed."
  exit 1
fi
echo "check-public: clean"

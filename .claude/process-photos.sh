#!/bin/bash
# Convertit (HEIC->JPG) et optimise les photos pour le web.
# Les originaux dans assets/photos/ ne sont PAS modifiés.
# Sortie : assets/web/<slug>/<slug>-NN.jpg
#
# ORDRE : un préfixe numérique "N." ou "N " place la photo en position N.
#   ex. "1.xxx" = 1re, "2.xxx" = 2e, "3.xxx" = 3e.
#   Les photos sans préfixe remplissent les positions restantes (ordre alphabétique).
set -e

ROOT="/Users/martinpacey/Desktop/Portfolio"
SRC="$ROOT/assets/photos"
OUT="$ROOT/assets/web"
MAX=2000
QUALITY=80

rm -rf "$OUT"
mkdir -p "$OUT"

convert_one() {
  sips -s format jpeg -s formatOptions "$QUALITY" -Z "$MAX" "$1" --out "$2" >/dev/null 2>&1
}

process_event() {
  local slug="$1" dir="$2"
  [ -d "$dir" ] || return 0

  # Sépare : photos numérotées (slots[N]) et photos sans préfixe (leftover)
  local -a slots=() leftover=()
  local maxpos=0
  while IFS= read -r f; do
    [ -z "$f" ] && continue
    local base; base=$(basename "$f")
    if [[ "$base" =~ ^([0-9]+)[.\ ] ]]; then
      local pos="${BASH_REMATCH[1]}"
      slots[$pos]="$f"
      (( pos > maxpos )) && maxpos=$pos
    else
      leftover+=("$f")
    fi
  done < <(find "$dir" -maxdepth 1 -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" -o -iname "*.heic" -o -iname "*.webp" \) | sort)

  # Construit la liste ordonnée finale
  local total=$(( ${#leftover[@]} + ${#slots[@]} ))
  local loopmax=$total
  (( maxpos > loopmax )) && loopmax=$maxpos
  local -a ordered=()
  local li=0 pos
  for (( pos=1; pos<=loopmax; pos++ )); do
    if [ -n "${slots[$pos]+x}" ]; then
      ordered+=("${slots[$pos]}")
    elif (( li < ${#leftover[@]} )); then
      ordered+=("${leftover[$li]}"); li=$((li+1))
    fi
  done
  while (( li < ${#leftover[@]} )); do ordered+=("${leftover[$li]}"); li=$((li+1)); done

  [ ${#ordered[@]} -eq 0 ] && return 0
  mkdir -p "$OUT/$slug"
  local i=1 num
  for f in "${ordered[@]}"; do
    printf -v num "%02d" "$i"
    convert_one "$f" "$OUT/$slug/$slug-$num.jpg"
    i=$((i+1))
  done
  echo "  $slug : ${#ordered[@]} photo(s)"
}

echo "Traitement des événements..."
process_event "gp-explorer" "$SRC/cupra/01-gp-explorer-3"
process_event "cupra-raval" "$SRC/cupra/02-lancement-cupra-raval"
process_event "running-club" "$SRC/cupra/03-cupra-running-club"
process_event "road-trip"    "$SRC/cupra/04-road-trip-influence-allemagne"
process_event "padel-remontada" "$SRC/cupra/05-padel-tournoi-remontada"
process_event "padel-bordeaux"  "$SRC/cupra/06-premier-padel-bordeaux"
process_event "game-changers"   "$SRC/cupra/07-cupra-game-changers"
process_event "reseau-b2b"   "$SRC/cupra/08-evenements-reseau-b2b"
process_event "tapas"        "$SRC/tapas-nocturne"

echo "Portrait..."
PORTRAIT=$(find "$SRC/moi" -maxdepth 1 -type f \( -iname "*.jpg" -o -iname "*.jpeg" -o -iname "*.png" -o -iname "*.heic" \) | sort | head -1)
if [ -n "$PORTRAIT" ]; then
  mkdir -p "$OUT/moi"
  sips -s format jpeg -s formatOptions "$QUALITY" -Z 1600 "$PORTRAIT" --out "$OUT/moi/portrait.jpg" >/dev/null 2>&1
  echo "  portrait.jpg OK"
fi

echo "Terminé."

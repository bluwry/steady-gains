#!/usr/bin/env sh
set -eu
APP_HOME="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"
VERSION="8.9"
if [ -n "${GRADLE_HOME:-}" ] && [ -x "$GRADLE_HOME/bin/gradle" ]; then
  INSTALLED_VERSION=$("$GRADLE_HOME/bin/gradle" --version 2>/dev/null | awk '/^Gradle / {print $2; exit}')
  if [ "$INSTALLED_VERSION" = "$VERSION" ]; then
    exec "$GRADLE_HOME/bin/gradle" "$@"
  fi
fi
USER_GRADLE_HOME="${GRADLE_USER_HOME:-$HOME/.gradle}"
DIST_DIR="$USER_GRADLE_HOME/steady-gains/gradle-$VERSION"
if [ ! -x "$DIST_DIR/bin/gradle" ]; then
  mkdir -p "$USER_GRADLE_HOME/steady-gains"
  ZIP="$USER_GRADLE_HOME/steady-gains/gradle-$VERSION-bin.zip"
  echo "Gradle $VERSION is not installed; downloading it from services.gradle.org..."
  if command -v curl >/dev/null 2>&1; then
    curl -fL "https://services.gradle.org/distributions/gradle-$VERSION-bin.zip" -o "$ZIP"
  elif command -v wget >/dev/null 2>&1; then
    wget -O "$ZIP" "https://services.gradle.org/distributions/gradle-$VERSION-bin.zip"
  else
    echo "Install Gradle $VERSION or add curl/wget to PATH." >&2
    exit 1
  fi
  if ! command -v unzip >/dev/null 2>&1; then
    echo "Please install unzip to unpack Gradle." >&2
    exit 1
  fi
  unzip -q -o "$ZIP" -d "$USER_GRADLE_HOME/steady-gains"
fi
exec "$DIST_DIR/bin/gradle" "$@"

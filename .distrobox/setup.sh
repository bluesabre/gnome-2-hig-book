#!/usr/bin/env bash
# Provisions the distrobox container with the Hugo version pinned in
# .github/workflows/hugo.yml, so local builds match production.
#
# Hugo is installed inside the container into /usr/local/bin (already on
# PATH), and its cache lives under /var/cache instead of the home directory
# distrobox shares with the host.
set -euo pipefail

HUGO_VERSION="0.160.1"
CACHE_DIR="/var/cache/gnome-2-hig-book"

case "$(uname -m)" in
  x86_64) HUGO_ARCH=64bit ;;
  aarch64) HUGO_ARCH=ARM64 ;;
  *) echo "Unsupported architecture: $(uname -m)" >&2; exit 1 ;;
esac

if [ "$(/usr/local/bin/hugo version 2>/dev/null | grep -oP 'v\K[0-9.]+' | head -1)" != "$HUGO_VERSION" ]; then
  echo "Installing Hugo extended ${HUGO_VERSION}..."
  curl -fsSL "https://github.com/gohugoio/hugo/releases/download/v${HUGO_VERSION}/hugo_extended_${HUGO_VERSION}_Linux-${HUGO_ARCH}.tar.gz" \
    | sudo tar -C /usr/local/bin -xz hugo
fi

# Keep the Hugo cache out of the shared host home directory.
sudo mkdir -p "$CACHE_DIR"
sudo chmod 1777 "$CACHE_DIR"
sudo tee /etc/profile.d/gnome-2-hig-book.sh >/dev/null <<PROFILE
export HUGO_CACHEDIR=${CACHE_DIR}/hugo
PROFILE

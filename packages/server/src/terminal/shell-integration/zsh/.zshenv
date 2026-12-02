typeset -g ZENTLINK_SHELL_INTEGRATION_DIR="${${(%):-%N}:A:h}"

if [[ -n "${ZENTLINK_ZSH_ZDOTDIR-}" ]]; then
  export ZDOTDIR="${ZENTLINK_ZSH_ZDOTDIR}"
else
  unset ZDOTDIR
fi

if [[ -n "${ZDOTDIR-}" ]]; then
  if [[ -f "${ZDOTDIR}/.zshenv" ]]; then
    source "${ZDOTDIR}/.zshenv"
  fi
elif [[ -f "${HOME}/.zshenv" ]]; then
  source "${HOME}/.zshenv"
fi

source "${ZENTLINK_SHELL_INTEGRATION_DIR}/zentlink-integration.zsh"

#!/usr/bin/env bash
# Expose demo ports (bound to 127.0.0.1 in the container) on 0.0.0.0 with a +10000 offset.
# The web app (Vite) listens on IPv6 ::1 only, so 5173 is forwarded to [::1], the others to 127.0.0.1.
for p in 8080 8081 5173; do
  target="TCP:127.0.0.1:$p"; [ "$p" = 5173 ] && target="TCP6:[::1]:$p"
  pgrep -f "socat TCP-LISTEN:1$p" >/dev/null || nohup socat TCP-LISTEN:1$p,fork,reuseaddr "$target" >/dev/null 2>&1 &
done
echo "forwarding 18080->8080 18081->8081 15173->5173"

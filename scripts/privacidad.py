"""Busca datos personales en los ficheros del repositorio y en los autores de los commits. Sale con error si encuentra algo."""
import re, subprocess, sys
git = lambda *a: subprocess.run(['git', *a], capture_output=True, text=True, errors='replace').stdout
PATRON = r'[A-Za-z0-9._%+-]+@(gmail|hotmail|outlook|live|icloud|yahoo|unir)\.[a-z.]+|C:.{1,2}Users.{1,2}[A-Za-z]|/Users/[a-z]|ghp_[A-Za-z0-9]{20}|github_pat_|AIza[0-9A-Za-z_-]{30}|sk-ant-|BEGIN [A-Z ]*PRIVATE KEY'
fallos = [l[:160] for l in git('grep', '-n', '-I', '-P', PATRON, '--', '.', ':!scripts/privacidad.py').splitlines()]
rango = sys.argv[1] if len(sys.argv) > 1 else '-1'
fallos += [f'commit con correo no protegido: {l.split()[0]}' for l in git('log', rango, '--format=%h %ae %ce').splitlines() if any('noreply' not in c for c in l.split()[1:])]
print('\n'.join(fallos) or 'PRIVACIDAD OK')
sys.exit(1 if fallos else 0)

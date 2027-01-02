#!/bin/bash
# espera a que vuelva la carpeta outputs y copia la entrega (max 3 h)
for i in $(seq 360); do if ls /mnt/user-data/outputs >/dev/null 2>&1 && cp -r /dev/shm/shm/ent/. /mnt/user-data/outputs/; then (cd /dev/shm/shm/ent && find . -type f -exec cmp {} /mnt/user-data/outputs/{} \;) > /dev/shm/shm/copia.log 2>&1; echo "copiado $(date)" >> /dev/shm/shm/copia.log; echo "- $(date +%H:%M) | MUNDIAL+SUSCRIPTORES (242/243) | copiado a outputs" >> /home/claude/p3d/ESTADO.md; exit; fi; sleep 30; done

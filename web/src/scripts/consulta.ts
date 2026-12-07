// Envío de una consulta por el canal configurado en src/data/altar.ts.
// Lo usan el formulario de contacto y el configurador «Arma tu boda».

export interface DestinoConsulta {
  canal: string; // 'whatsapp' | 'correo' | 'instagram' | ''
  whatsapp?: string;
  correo?: string;
  instagram?: string;
}

/** «2027-03-20» → «20 de marzo de 2027». Si el valor no es una fecha, lo devuelve tal cual. */
export function fechaLegible(iso: string): string {
  const fecha = new Date(`${iso}T12:00:00`);
  return Number.isNaN(fecha.getTime())
    ? iso
    : fecha.toLocaleDateString('es-PE', { day: 'numeric', month: 'long', year: 'numeric' });
}

/** Lee el destino de los atributos data-* de un elemento (data-canal, data-whatsapp…). */
export function leerDestino(el: HTMLElement): DestinoConsulta {
  const { canal = '', whatsapp, correo, instagram } = el.dataset;
  return { canal, whatsapp, correo, instagram };
}

/**
 * Abre el canal con el mensaje. Devuelve false si no hay canal configurado.
 * `avisar` muestra al visitante qué pasó (solo se usa con Instagram, que no
 * permite dejar el mensaje escrito: se copia al portapapeles).
 */
export function enviarConsulta(
  destino: DestinoConsulta,
  texto: string,
  asunto: string,
  avisar: (mensaje: string) => void,
): boolean {
  if (destino.canal === 'whatsapp' && destino.whatsapp) {
    window.open(`https://wa.me/${destino.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
    return true;
  }

  if (destino.canal === 'correo' && destino.correo) {
    location.href = `mailto:${destino.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(texto)}`;
    return true;
  }

  if (destino.canal === 'instagram' && destino.instagram) {
    // El chat se abre en el mismo gesto del clic para que el navegador no lo bloquee.
    const copia = navigator.clipboard?.writeText(texto) ?? Promise.reject(new Error('sin portapapeles'));
    window.open(`https://ig.me/m/${destino.instagram}`, '_blank', 'noopener');
    copia.then(
      () => avisar('Mensaje copiado. Péguenlo en el chat de Instagram y envíenlo.'),
      () => avisar(`No pudimos copiar el mensaje. Cópienlo aquí y péguenlo en Instagram:\n\n${texto}`),
    );
    return true;
  }

  return false;
}

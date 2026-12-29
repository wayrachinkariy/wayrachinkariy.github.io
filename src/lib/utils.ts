export function generateMailTo({ to = '', toName = '', subject = '', body = '', cc = '', bcc = '' }) {
  const params = [];

  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  if (cc) params.push(`cc=${encodeURIComponent(cc)}`);
  if (bcc) params.push(`bcc=${encodeURIComponent(bcc)}`);

  const destinatario = (`${toName} <${to}>`);

  const query = params.join('&');
  return query ? `mailto:${encodeURIComponent(destinatario)}?${query}` : `mailto:${encodeURIComponent(to)}`;
}
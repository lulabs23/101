module.exports = async (req, res) => {
  const arret = String(req.query.arret || '');
  const ligne = String(req.query.ligne || '');
  if (!/^\d{5,9}$/.test(arret) || !/^101[AR]$/.test(ligne)) {
    res.status(400).json({ error: 'requête invalide' });
    return;
  }
  const url = 'https://nomadboutique.actigraph.com/api/prochains-passages-reel?arret=' + arret + '&ligne=' + ligne + '&direction=0&date=';
  try {
    const r = await fetch(url, { headers: { Accept: 'application/json', 'User-Agent': 'Mozilla/5.0 (Bus 101)' } });
    const body = await r.text();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=10, stale-while-revalidate=20');
    res.status(r.status).send(body);
  } catch (e) {
    res.status(502).json({ error: 'Nomad injoignable' });
  }
};

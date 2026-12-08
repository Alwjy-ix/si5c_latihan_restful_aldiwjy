import { useEffect, useState } from 'react';
// const prodi = [
//   { _id: '1', kode: 'SI', nama: 'Sistem Informasi' },
//   { _id: '2', kode: 'TI', nama: 'Teknik Informatika' },
//   { _id: '3', kode: 'TE', nama: 'Teknik Elektro' },
// ];

function TabelProdi({ data }) {
  return (
    <div className="kartu tabel-wrap">
      <table>
        <thead>
          <tr><th>No</th><th>Kode</th><th>Nama</th></tr>
        </thead>
        <tbody>
          {data.map((p, index) => (
            <tr key={p._id}>
              <td><b>{index + 1}</b></td>
              <td><b>{p.kode}</b></td>
              <td>{p.nama}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [prodi, setProdi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); 
  useEffect(() => {
    fetch('/api/prodi') // panggil api prodi
      .then((res) => {
        if (!res.ok) throw new Error(`Gagal memuat (HTTP ${res.status})`);
        return res.json();
      })
      .then((data) => setProdi(data)) //respon disimpan kedalam state
      .catch((err) => setError(err.message)) // jika error, simpan pesan error ke state error
      .finally(() => setLoading(false)); // mengubah value loading menjadi false
  }, []);
  return (
    <main className="konten">
      <h1>Program Studi</h1>
      <p className="redup">Ada {prodi.length} prodi.</p>
      {/* <ul>
        {prodi.map((p) => (
          <li key={p._id}>{p.kode} — {p.nama}</li>
        ))}
      </ul> */}
      {loading && <p className="redup">Memuat…</p>}
      {error && <div className="error">{error}</div>}
      {!loading && !error && <TabelProdi data={prodi} />}
      {/* <TabelProdi data={prodi} /> */}
    </main>
  );
}
import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Card from '../components/Card'
import ErrorMessage from '../components/ErrorMessage'
import FormField from '../components/FormField'
import { usePengajuan } from '../context/PengajuanContext'
import { daftarAula } from '../data/aula'
import { useForm } from '../hooks/useForm'
import { usePeminjaman } from '../hooks/usePeminjaman'
import { submitPeminjaman } from '../services/peminjamanService'
import type { Peminjaman } from '../types/index'
import { todayISO, validatePeminjamanForm, type PeminjamanFormValues } from '../utils/validators'

const nilaiAwal: PeminjamanFormValues = {
  nama: '',
  organisasi: '',
  email: '',
  kegiatan: '',
  keperluan: '',
  aulaId: '',
  tanggal: '',
  jamMulai: '',
  jamSelesai: '',
  jumlahPeserta: '',
}

export default function AjukanPage() {
  const navigate = useNavigate()
  const { data, loading: loadingData, error: errorData, refetch: refetchData } = usePeminjaman()
  const { pengajuan, tambahPengajuan } = usePengajuan()
  const [mengirim, setMengirim] = useState(false)
  const [errorKirim, setErrorKirim] = useState<Error | null>(null)
  const [sukses, setSukses] = useState('')

  const semuaPeminjaman = useMemo(() => {
    const byId = new Map<number, Peminjaman>()
    data?.forEach((item) => byId.set(item.id, item))
    pengajuan.forEach((item) => byId.set(item.id, item))
    return [...byId.values()]
  }, [data, pengajuan])

  const form = useForm<PeminjamanFormValues>({
    initialValues: nilaiAwal,
    validate: (values) => validatePeminjamanForm(values, daftarAula, semuaPeminjaman),
  })

  async function submitForm(): Promise<void> {
    setErrorKirim(null)
    setSukses('')

    if (!form.validateAll()) return

    setMengirim(true)
    try {
      const hasil = await submitPeminjaman({
        kegiatan: form.values.kegiatan,
        keperluan: form.values.keperluan,
        peminjamId: 0,
        aulaId: Number(form.values.aulaId),
        tanggal: form.values.tanggal,
        jamMulai: form.values.jamMulai,
        jamSelesai: form.values.jamSelesai,
        jumlahPeserta: Number(form.values.jumlahPeserta),
        kategori: 'seminar',
      })

      const idBaru = pengajuan.reduce((maks, item) => Math.max(maks, item.id), 100) + 1
      tambahPengajuan({
        ...hasil,
        id: idBaru,
        peminjam: {
          id: 0,
          nama: form.values.nama,
          email: form.values.email,
          telepon: '-',
          organisasi: form.values.organisasi,
        },
        status: 'menunggu',
      })

      setSukses('Pengajuan berhasil dikirim.')
      form.reset()
      window.setTimeout(() => navigate(`/peminjaman/${idBaru}`), 700)
    } catch (err) {
      setErrorKirim(err instanceof Error ? err : new Error('Gagal mengirim pengajuan.'))
    } finally {
      setMengirim(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault()
    void submitForm()
  }

  if (loadingData) return <p>Memuat data pendukung...</p>
  if (errorData) {
    return <ErrorMessage message={errorData.message} refetch={refetchData} />
  }

  const { values, errors, handleChange, handleBlur } = form

  return (
    <div className="ajukan-page">
      <h1>Ajukan Peminjaman</h1>
      <p className="disclaimer">DATA CONTOH, bukan data resmi fakultas.</p>

      <Card title="Formulir pengajuan">
        <form className="ajukan-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <FormField label="Nama peminjam" error={errors.nama}>
              <input
                name="nama"
                value={values.nama}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Nama lengkap"
              />
            </FormField>

            <FormField label="Organisasi" error={errors.organisasi}>
              <input
                name="organisasi"
                value={values.organisasi}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Unit atau organisasi"
              />
            </FormField>

            <FormField label="Email" error={errors.email}>
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="nama@email.com"
              />
            </FormField>

            <FormField label="Nama kegiatan" error={errors.kegiatan}>
              <input
                name="kegiatan"
                value={values.kegiatan}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Minimal 5 karakter"
              />
            </FormField>

            <FormField label="Aula" error={errors.aulaId}>
              <select
                name="aulaId"
                value={values.aulaId}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="">Pilih aula</option>
                {daftarAula.map((aula) => (
                  <option key={aula.id} value={aula.id}>
                    {aula.nama} ({aula.kapasitas} orang)
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Jumlah peserta" error={errors.jumlahPeserta}>
              <input
                type="number"
                name="jumlahPeserta"
                min="1"
                value={values.jumlahPeserta}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </FormField>

            <FormField label="Tanggal" error={errors.tanggal}>
              <input
                type="date"
                name="tanggal"
                min={todayISO()}
                value={values.tanggal}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </FormField>

            <FormField label="Jam mulai" error={errors.jamMulai}>
              <input
                type="time"
                name="jamMulai"
                value={values.jamMulai}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </FormField>

            <FormField label="Jam selesai" error={errors.jamSelesai}>
              <input
                type="time"
                name="jamSelesai"
                value={values.jamSelesai}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            </FormField>

            <FormField label="Keperluan" error={errors.keperluan}>
              <textarea
                name="keperluan"
                rows={4}
                value={values.keperluan}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Minimal 20 karakter"
              />
            </FormField>
          </div>

          {errorKirim && (
            <ErrorMessage
              message={errorKirim.message}
              refetch={() => {
                void submitForm()
              }}
            />
          )}
          {sukses && (
            <p className="success-message" role="status">
              {sukses}
            </p>
          )}

          <Button type="submit" variant="primary" disabled={mengirim}>
            {mengirim ? 'Mengirim...' : 'Kirim Pengajuan'}
          </Button>
        </form>
      </Card>
    </div>
  )
}

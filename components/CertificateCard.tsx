import { FileBadge, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

const features = [
  'Dostęp do wszystkich materiałów kursu',
  'Możliwość konsultacji online',
  'Spersonalizowany plan treningowy',
  'Wsparcie społeczności',
  'Dożywotni dostęp do aktualizacji',
  'Certyfikat ukończenia kursu'
]

export default function CertificateCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/80 to-indigo-950 p-8 md:p-10 shadow-lg shadow-purple-800/40">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <FileBadge className="w-8 h-8 text-purple-400" />
          <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
            Certyfikat YullFit w pakiecie 99 €
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-purple-400 flex-shrink-0" />
              <span className="text-gray-200">{feature}</span>
            </div>
          ))}
        </div>

        <Link
          href="/program"
          className="inline-block w-full md:w-auto text-center px-8 py-3 text-lg font-semibold text-white
                   bg-gradient-to-r from-purple-500 to-indigo-500 rounded-xl
                   hover:scale-105 hover:brightness-110 transition-all duration-300
                   shadow-md shadow-purple-800/30"
        >
          Rozpoczynam
        </Link>
      </div>
    </div>
  )
}

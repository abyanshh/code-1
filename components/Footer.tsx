import Link from "next/link"
import Image from "next/image"
import { FaInstagram, FaLinkedin } from "react-icons/fa"
import { MdEmail, MdPhone } from "react-icons/md"

const Footer = () => {
  return (
    <footer className="bg-background border-t border-orange-700 rounded-t-4xl p-12 flex flex-col items-center justify-center gap-8">
      {/* Logo di tengah atas */}
      <div className="flex justify-center">
        <Image
          src="/assets/karlin.png"
          alt="Karlin Logo"
          width={60}
          height={60}
          className="object-contain"
        />
      </div>

      {/* Konten utama footer */}
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
        {/* Alamat kantor */}
        <div className="max-w-xs">
          <p className="font-semibold text-lg mb-2">Head Office</p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Dipo Tower, Jl. Gatot Subroto No.51-52 Lantai 12, RW.7, Petamburan,
            Kecamatan Tanah Abang, Kota Jakarta Pusat, DKI Jakarta 10260
          </p>
        </div>

        {/* Kontak & Sosial Media */}
        <div className="flex flex-col gap-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <MdPhone className="text-orange-700 w-5 h-5" />
            <span>021-29866030</span>
          </div>
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <MdEmail className="text-orange-700 w-5 h-5" />
            <span>sales@karlin-mastrindo.com</span>
          </div>
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <FaInstagram className="text-orange-700 w-5 h-5" />
            <Link
              href="https://www.instagram.com/karlin_mastrindo"
              target="_blank"
              className="hover:text-orange-500 transition"
            >
              @karlin_mastrindo
            </Link>
          </div>
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <FaLinkedin className="text-orange-700 w-5 h-5" />
            <Link
              href="https://www.linkedin.com/company/pt-karlin-mastrindo"
              target="_blank"
              className="hover:text-orange-500 transition"
            >
              PT Karlin Mastrindo
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

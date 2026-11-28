// Product catalogue. Prices are not shown – customers send an inquiry instead.

import { useMemo } from 'react'
import { useLang } from '../i18n/lang'
import type { Lang } from '../i18n/lang'
import office2024Std from '../assets/products/office-2024-standard.jpg'
import office2024Pro from '../assets/products/office-2024-professional-plus.jpg'
import excel2024 from '../assets/products/excel-2024.jpg'
import win11Pro from '../assets/products/windows-11-pro.jpg'
import ws2025Std from '../assets/products/windows-server-2025-standard.jpg'
import ws2022Dc from '../assets/products/windows-server-2022-datacenter.jpg'
import sql2022 from '../assets/products/sql-server-2022.jpg'
import sql2022DeviceCal from '../assets/products/sql-server-2022-device-cal.jpg'

export type Category = 'office' | 'windows' | 'server'

export type LicenseKind = 'Retail' | 'Volume' | 'OEM' | 'Used / Remarketed'

export interface Product {
  id: string
  name: string
  category: Category
  edition: string
  license: LicenseKind
  description: string
  delivery: string
  popular?: boolean
  /** Short promo label, e.g. "Volume discount" – shown as an offer. */
  offer?: string
  /** Minimum order quantity for bulk-only items. */
  minQuantity?: number
  /** Product box shot, only when it shows exactly this product. */
  image?: string
  features: string[]
}

export const categories: { id: Category; label: string; blurb: string }[] = [
  { id: 'office', label: 'Microsoft Office', blurb: 'Word, Excel, Outlook & more' },
  { id: 'windows', label: 'Windows', blurb: 'Desktop operating systems' },
  { id: 'server', label: 'Server & CALs', blurb: 'Windows Server, SQL Server & CALs' },
]

export const products: Product[] = [
  {
    id: 'office-2024-pro',
    image: office2024Pro,
    name: 'Office 2024 Professional Plus',
    category: 'office',
    edition: 'LTSC',
    license: 'Volume',
    description:
      'The complete Office suite for businesses: Word, Excel, PowerPoint, Outlook, Access and Publisher. A perpetual license with long-term security updates and no subscription.',
    delivery: 'Same-day delivery',
    popular: true,
    offer: 'Volume discount',
    features: ['Word, Excel, PowerPoint, Outlook', 'Access & Publisher included', 'Perpetual license'],
  },
  {
    id: 'office-2024-std',
    image: office2024Std,
    name: 'Office 2024 Standard',
    category: 'office',
    edition: 'LTSC',
    license: 'Volume',
    description:
      'The essential Office apps for everyday work – Word, Excel, PowerPoint and Outlook – as a one-time purchase for one PC.',
    delivery: 'Same-day delivery',
    features: ['Word, Excel, PowerPoint, Outlook', 'For 1 PC', 'Perpetual license'],
  },
  {
    id: 'office-2021-pro',
    name: 'Office 2021 Professional Plus',
    category: 'office',
    edition: 'LTSC',
    license: 'Used / Remarketed',
    description:
      'Genuine remarketed Office 2021 Professional Plus licenses with full ownership documentation – the full suite at a much lower cost than new.',
    delivery: 'Within 2 hours',
    offer: 'Best value',
    features: ['Full Office suite', 'Audit-proof documentation', 'Perpetual license'],
  },
  {
    id: 'office-2019-std',
    name: 'Office 2019 Standard',
    category: 'office',
    edition: 'Volume',
    license: 'Used / Remarketed',
    description:
      'Proven Office 2019 Standard for teams that need reliable core apps. Supplied with a license transfer certificate.',
    delivery: 'Within 2 hours',
    features: ['Word, Excel, PowerPoint, Outlook', 'Transfer certificate', 'Perpetual license'],
  },
  {
    id: 'excel-2024',
    image: excel2024,
    name: 'Excel 2024',
    category: 'office',
    edition: 'LTSC',
    license: 'Volume',
    description:
      'Microsoft Excel 2024 as a standalone app – spreadsheets, charts and data analysis as a one-time purchase, without the rest of the Office suite.',
    delivery: 'Same-day delivery',
    features: ['Standalone Excel app', 'For 1 PC', 'Perpetual license'],
  },
  {
    id: 'win-11-pro',
    image: win11Pro,
    name: 'Windows 11 Pro',
    category: 'windows',
    edition: '64-bit',
    license: 'Retail',
    description:
      'Windows 11 Pro for professionals and small businesses, with BitLocker encryption, Hyper-V, Remote Desktop and domain join.',
    delivery: 'Same-day delivery',
    popular: true,
    features: ['BitLocker & Hyper-V', 'Domain join', 'Lifetime activation'],
  },
  {
    id: 'win-11-home',
    name: 'Windows 11 Home',
    category: 'windows',
    edition: '64-bit',
    license: 'Retail',
    description: 'The everyday Windows 11 edition for home and personal use, available in all languages.',
    delivery: 'Same-day delivery',
    features: ['For home & personal use', 'All languages', 'Lifetime activation'],
  },
  {
    id: 'win-11-ent',
    name: 'Windows 11 Enterprise LTSC',
    category: 'windows',
    edition: 'LTSC 2024',
    license: 'Volume',
    description:
      'A stable, long-term servicing edition of Windows 11 for critical systems, kiosks and industrial PCs – security updates without feature changes.',
    delivery: 'Within 2 hours',
    features: ['Long-term servicing', 'Enterprise security', 'Volume activation'],
  },
  {
    id: 'ws-2025-std',
    image: ws2025Std,
    name: 'Windows Server 2025 Standard',
    category: 'server',
    edition: '16 Core',
    license: 'Volume',
    description:
      'The newest Windows Server for physical or lightly virtualised environments. Covers 16 cores and includes rights for two virtual machines.',
    delivery: 'Within 2 hours',
    popular: true,
    offer: 'New release',
    features: ['2 virtual machines', '16 core license pack', 'Downgrade rights'],
  },
  {
    id: 'ws-2025-dc',
    name: 'Windows Server 2025 Datacenter',
    category: 'server',
    edition: '16 Core',
    license: 'Volume',
    description:
      'For highly virtualised data centers and cloud environments: unlimited virtual machines, Storage Spaces Direct and software-defined networking.',
    delivery: 'Within 2 hours',
    features: ['Unlimited virtual machines', 'Storage Spaces Direct', 'Downgrade rights'],
  },
  {
    id: 'ws-2022-std',
    name: 'Windows Server 2022 Standard',
    category: 'server',
    edition: '16 Core',
    license: 'Used / Remarketed',
    description:
      'Remarketed Windows Server 2022 Standard licenses – a cost-effective way to license proven server infrastructure.',
    delivery: 'Within 4 hours',
    features: ['2 virtual machines', 'Transfer certificate', 'Perpetual license'],
  },
  {
    id: 'ws-2025-dc-2core',
    name: 'Windows Server 2025 Datacenter',
    category: 'server',
    edition: '2 Core',
    license: 'Used / Remarketed',
    description:
      'Used Windows Server 2025 Datacenter 2-core licenses for large virtualised environments – available in bulk from 50 units.',
    delivery: 'Within 4 hours',
    minQuantity: 50,
    features: ['Unlimited virtual machines', '2-core license pack', 'Transfer certificate'],
  },
  {
    id: 'ws-2025-user-cal',
    name: 'Windows Server 2025 User CAL',
    category: 'server',
    edition: '1 User',
    license: 'Used / Remarketed',
    description:
      'Used Windows Server 2025 User CALs. Each one lets a named user access Windows Server from any number of devices. Available from 500 units.',
    delivery: 'Within 4 hours',
    minQuantity: 500,
    features: ['Access for 1 named user', 'Any number of devices', 'Transfer certificate'],
  },
  {
    id: 'rds-2025-device-cal',
    name: 'RDS 2025 Device CAL',
    category: 'server',
    edition: '1 Device',
    license: 'Used / Remarketed',
    description:
      'Used Remote Desktop Services 2025 Device CALs. Each one lets a single device connect to remote desktops and apps. Available from 500 units.',
    delivery: 'Within 4 hours',
    minQuantity: 500,
    features: ['Remote desktop access', 'Access for 1 device', 'Transfer certificate'],
  },
  {
    id: 'sql-2025-std-2core',
    name: 'SQL Server 2025 Standard',
    category: 'server',
    edition: '2 Core · without Software Assurance',
    license: 'Used / Remarketed',
    description: 'Used SQL Server 2025 Standard, licensed per core (2-core pack), without Software Assurance.',
    delivery: 'Within 4 hours',
    features: ['Per-core licensing', 'Without Software Assurance', 'Transfer certificate'],
  },
  {
    id: 'sql-2025-std',
    name: 'SQL Server 2025 Standard',
    category: 'server',
    edition: 'Server · without Software Assurance',
    license: 'Used / Remarketed',
    description: 'Used SQL Server 2025 Standard server license, without Software Assurance.',
    delivery: 'Within 4 hours',
    features: ['Server license', 'Without Software Assurance', 'Transfer certificate'],
  },
  {
    id: 'ws-2022-dc',
    image: ws2022Dc,
    name: 'Windows Server 2022 Datacenter',
    category: 'server',
    edition: '16 Core',
    license: 'Used / Remarketed',
    description:
      'Remarketed Windows Server 2022 Datacenter licenses for highly virtualised environments – unlimited virtual machines at a fraction of the new price.',
    delivery: 'Within 4 hours',
    features: ['Unlimited virtual machines', 'Transfer certificate', 'Perpetual license'],
  },
  {
    id: 'sql-2022-std',
    image: sql2022,
    name: 'SQL Server 2022 Standard',
    category: 'server',
    edition: 'Server',
    license: 'Used / Remarketed',
    description:
      'Used SQL Server 2022 Standard server license – Microsoft’s proven database platform for business applications and reporting.',
    delivery: 'Within 4 hours',
    features: ['Server + CAL licensing', 'Business intelligence', 'Transfer certificate'],
  },
  {
    id: 'sql-2022-std-device-cal',
    image: sql2022DeviceCal,
    name: 'SQL Server 2022 Standard Device CAL',
    category: 'server',
    edition: '1 Device',
    license: 'Used / Remarketed',
    description:
      'Used SQL Server 2022 Standard Device CALs. Each one lets a single device access SQL Server 2022, regardless of how many people use it.',
    delivery: 'Within 4 hours',
    features: ['Access for 1 device', 'Any number of users', 'Transfer certificate'],
  },
]

export const getProduct = (id: string | null) => products.find((p) => p.id === id)

// ===== Translations =====
// Product names stay in English (they are Microsoft product names). Everything else is translated here.

type ProductText = Pick<Product, 'description' | 'features'> & { edition?: string }

const deText: Record<string, ProductText> = {
  'office-2024-pro': {
    description:
      'Die komplette Office-Suite für Unternehmen: Word, Excel, PowerPoint, Outlook, Access und Publisher. Eine Dauerlizenz mit langfristigen Sicherheitsupdates – ganz ohne Abo.',
    features: ['Word, Excel, PowerPoint, Outlook', 'Inklusive Access & Publisher', 'Dauerlizenz'],
  },
  'office-2024-std': {
    description:
      'Die wichtigsten Office-Apps für den Arbeitsalltag – Word, Excel, PowerPoint und Outlook – als Einmalkauf für einen PC.',
    features: ['Word, Excel, PowerPoint, Outlook', 'Für 1 PC', 'Dauerlizenz'],
  },
  'office-2021-pro': {
    description:
      'Original gebrauchte Office 2021 Professional Plus Lizenzen mit vollständiger Eigentumsdokumentation – die komplette Suite deutlich günstiger als neu.',
    features: ['Komplette Office-Suite', 'Revisionssichere Dokumentation', 'Dauerlizenz'],
  },
  'office-2019-std': {
    description:
      'Bewährtes Office 2019 Standard für Teams, die zuverlässige Kern-Apps brauchen. Geliefert mit Lizenz-Übertragungszertifikat.',
    features: ['Word, Excel, PowerPoint, Outlook', 'Übertragungszertifikat', 'Dauerlizenz'],
  },
  'excel-2024': {
    description:
      'Microsoft Excel 2024 als Einzel-App – Tabellen, Diagramme und Datenanalyse als Einmalkauf, ohne den Rest der Office-Suite.',
    features: ['Excel als Einzel-App', 'Für 1 PC', 'Dauerlizenz'],
  },
  'win-11-pro': {
    description:
      'Windows 11 Pro für Profis und kleine Unternehmen – mit BitLocker-Verschlüsselung, Hyper-V, Remotedesktop und Domänenbeitritt.',
    features: ['BitLocker & Hyper-V', 'Domänenbeitritt', 'Unbegrenzte Aktivierung'],
  },
  'win-11-home': {
    description: 'Die Windows 11 Edition für Zuhause und den privaten Gebrauch, in allen Sprachen erhältlich.',
    features: ['Für Zuhause & privat', 'Alle Sprachen', 'Unbegrenzte Aktivierung'],
  },
  'win-11-ent': {
    description:
      'Eine stabile Langzeit-Edition von Windows 11 für kritische Systeme, Kiosk- und Industrie-PCs – Sicherheitsupdates ohne Funktionsänderungen.',
    features: ['Long-Term Servicing', 'Enterprise-Sicherheit', 'Volumenaktivierung'],
  },
  'ws-2025-std': {
    edition: '16 Kerne',
    description:
      'Der neueste Windows Server für physische oder gering virtualisierte Umgebungen. Deckt 16 Kerne ab und enthält Rechte für zwei virtuelle Maschinen.',
    features: ['2 virtuelle Maschinen', '16-Kern-Lizenzpaket', 'Downgrade-Rechte'],
  },
  'ws-2025-dc': {
    edition: '16 Kerne',
    description:
      'Für stark virtualisierte Rechenzentren und Cloud-Umgebungen: unbegrenzt viele virtuelle Maschinen, Storage Spaces Direct und Software-Defined Networking.',
    features: ['Unbegrenzte virtuelle Maschinen', 'Storage Spaces Direct', 'Downgrade-Rechte'],
  },
  'ws-2022-std': {
    edition: '16 Kerne',
    description:
      'Gebrauchte Windows Server 2022 Standard Lizenzen – eine kostengünstige Möglichkeit, bewährte Server-Infrastruktur zu lizenzieren.',
    features: ['2 virtuelle Maschinen', 'Übertragungszertifikat', 'Dauerlizenz'],
  },
  'ws-2025-dc-2core': {
    edition: '2 Kerne',
    description:
      'Gebrauchte Windows Server 2025 Datacenter 2-Kern-Lizenzen für große virtualisierte Umgebungen – in großen Mengen ab 50 Stück erhältlich.',
    features: ['Unbegrenzte virtuelle Maschinen', '2-Kern-Lizenzpaket', 'Übertragungszertifikat'],
  },
  'ws-2025-user-cal': {
    edition: '1 Benutzer',
    description:
      'Gebrauchte Windows Server 2025 User CALs. Jede CAL erlaubt einem namentlich bekannten Benutzer den Zugriff auf Windows Server von beliebig vielen Geräten. Erhältlich ab 500 Stück.',
    features: ['Zugriff für 1 Benutzer', 'Beliebig viele Geräte', 'Übertragungszertifikat'],
  },
  'rds-2025-device-cal': {
    edition: '1 Gerät',
    description:
      'Gebrauchte Remote Desktop Services 2025 Device CALs. Jede CAL erlaubt einem Gerät die Verbindung zu Remotedesktops und -Apps. Erhältlich ab 500 Stück.',
    features: ['Remotedesktop-Zugriff', 'Zugriff für 1 Gerät', 'Übertragungszertifikat'],
  },
  'sql-2025-std-2core': {
    edition: '2 Kerne · ohne Software Assurance',
    description: 'Gebrauchter SQL Server 2025 Standard, pro Kern lizenziert (2-Kern-Paket), ohne Software Assurance.',
    features: ['Lizenzierung pro Kern', 'Ohne Software Assurance', 'Übertragungszertifikat'],
  },
  'sql-2025-std': {
    edition: 'Server · ohne Software Assurance',
    description: 'Gebrauchte SQL Server 2025 Standard Serverlizenz, ohne Software Assurance.',
    features: ['Serverlizenz', 'Ohne Software Assurance', 'Übertragungszertifikat'],
  },
  'ws-2022-dc': {
    edition: '16 Kerne',
    description:
      'Gebrauchte Windows Server 2022 Datacenter Lizenzen für stark virtualisierte Umgebungen – unbegrenzt viele virtuelle Maschinen zu einem Bruchteil des Neupreises.',
    features: ['Unbegrenzte virtuelle Maschinen', 'Übertragungszertifikat', 'Dauerlizenz'],
  },
  'sql-2022-std': {
    description:
      'Gebrauchte SQL Server 2022 Standard Serverlizenz – Microsofts bewährte Datenbankplattform für Geschäftsanwendungen und Reporting.',
    features: ['Server- + CAL-Lizenzierung', 'Business Intelligence', 'Übertragungszertifikat'],
  },
  'sql-2022-std-device-cal': {
    edition: '1 Gerät',
    description:
      'Gebrauchte SQL Server 2022 Standard Device CALs. Jede CAL erlaubt einem Gerät den Zugriff auf SQL Server 2022 – unabhängig davon, wie viele Personen es nutzen.',
    features: ['Zugriff für 1 Gerät', 'Beliebig viele Benutzer', 'Übertragungszertifikat'],
  },
}

const deOffer: Record<string, string> = {
  'Volume discount': 'Mengenrabatt',
  'Best value': 'Preis-Tipp',
  'New release': 'Neuerscheinung',
}

const deDelivery: Record<string, string> = {
  'Same-day delivery': 'Lieferung am selben Tag',
  'Within 2 hours': 'Innerhalb von 2 Stunden',
  'Within 4 hours': 'Innerhalb von 4 Stunden',
}

const deLicense: Record<LicenseKind, string> = {
  Retail: 'Retail',
  Volume: 'Volumen',
  OEM: 'OEM',
  'Used / Remarketed': 'Gebraucht',
}

const deCategories: Record<Category, { label: string; blurb: string }> = {
  office: { label: 'Microsoft Office', blurb: 'Word, Excel, Outlook & mehr' },
  windows: { label: 'Windows', blurb: 'Desktop-Betriebssysteme' },
  server: { label: 'Server & CALs', blurb: 'Windows Server, SQL Server & CALs' },
}

/** Display label for a license kind. `product.license` itself stays in English for logic and admin e-mails. */
export const licenseLabel = (kind: LicenseKind, lang: Lang) => (lang === 'de' ? deLicense[kind] : kind)

export function localizeProduct(p: Product, lang: Lang): Product {
  if (lang === 'en') return p
  const t = deText[p.id]
  return {
    ...p,
    ...(t && { description: t.description, features: t.features, edition: t.edition ?? p.edition }),
    delivery: deDelivery[p.delivery] ?? p.delivery,
    offer: p.offer && (deOffer[p.offer] ?? p.offer),
  }
}

/** Products and categories in the current language. */
export function useCatalog() {
  const { lang } = useLang()
  return useMemo(() => {
    const list = products.map((p) => localizeProduct(p, lang))
    return {
      lang,
      products: list,
      categories: lang === 'en' ? categories : categories.map((c) => ({ ...c, ...deCategories[c.id] })),
      getProduct: (id: string | null) => list.find((p) => p.id === id),
    }
  }, [lang])
}

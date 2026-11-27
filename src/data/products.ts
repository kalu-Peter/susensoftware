// Product catalogue. Prices are not shown – customers send an inquiry instead.

export type Category = 'office' | 'windows' | 'server' | 'cal' | 'database' | 'apps'

export type LicenseKind = 'Retail' | 'Volume' | 'OEM' | 'Used / Remarketed' | 'CAL'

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
  features: string[]
}

export const categories: { id: Category; label: string; blurb: string }[] = [
  { id: 'office', label: 'Microsoft Office', blurb: 'Word, Excel, Outlook & more' },
  { id: 'windows', label: 'Windows', blurb: 'Desktop operating systems' },
  { id: 'server', label: 'Windows Server', blurb: 'Standard & Datacenter' },
  { id: 'cal', label: 'Client Access (CAL)', blurb: 'User & device access rights' },
  { id: 'database', label: 'SQL & Exchange', blurb: 'Data and mail servers' },
  { id: 'apps', label: 'Visio & Project', blurb: 'Professional apps' },
]

export const products: Product[] = [
  {
    id: 'office-2024-pro',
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
    id: 'win-11-pro',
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
    id: 'cal-2025-user',
    name: 'Windows Server 2025 User CAL',
    category: 'cal',
    edition: '1 User',
    license: 'CAL',
    description:
      'Gives one named user the right to access Windows Server 2025 from any number of devices. Required in addition to the server license.',
    delivery: 'Same-day delivery',
    features: ['Access for 1 named user', 'Any number of devices', 'Perpetual'],
  },
  {
    id: 'cal-2025-device',
    name: 'Windows Server 2025 Device CAL',
    category: 'cal',
    edition: '1 Device',
    license: 'CAL',
    description:
      'Gives one device the right to access Windows Server 2025, regardless of how many people use it – ideal for shared workstations.',
    delivery: 'Same-day delivery',
    features: ['Access for 1 device', 'Any number of users', 'Perpetual'],
  },
  {
    id: 'rds-2025-user',
    name: 'Remote Desktop Services 2025 User CAL',
    category: 'cal',
    edition: '1 User',
    license: 'CAL',
    description:
      'Lets one user connect to remote desktops and applications hosted on Windows Server 2025. Includes an activation guide.',
    delivery: 'Within 2 hours',
    offer: 'Bundle with Server',
    features: ['Remote desktop access', 'Activation guide included', 'Perpetual'],
  },
  {
    id: 'sql-2022-std',
    name: 'SQL Server 2022 Standard',
    category: 'database',
    edition: '2 Core',
    license: 'Volume',
    description:
      'Microsoft’s database platform for business applications and reporting, licensed per core (2-core pack).',
    delivery: 'Within 4 hours',
    features: ['Per-core licensing', 'Business intelligence', 'Downgrade rights'],
  },
  {
    id: 'exchange-2019-std',
    name: 'Exchange Server 2019 Standard',
    category: 'database',
    edition: 'Server',
    license: 'Used / Remarketed',
    description:
      'Run your own e-mail and calendar server on-premise with full control over your data. Supports up to 5 mailbox databases.',
    delivery: 'Within 4 hours',
    features: ['Up to 5 databases', 'On-premise mail control', 'Transfer certificate'],
  },
  {
    id: 'visio-2024-pro',
    name: 'Visio 2024 Professional',
    category: 'apps',
    edition: 'LTSC',
    license: 'Volume',
    description: 'Create professional diagrams, flowcharts, floor plans and network maps – as a one-time purchase.',
    delivery: 'Same-day delivery',
    features: ['Diagrams & flowcharts', 'Team collaboration', 'Perpetual license'],
  },
  {
    id: 'project-2024-pro',
    name: 'Project 2024 Professional',
    category: 'apps',
    edition: 'LTSC',
    license: 'Volume',
    description: 'Plan projects, manage resources and track progress with Microsoft Project 2024 Professional.',
    delivery: 'Same-day delivery',
    features: ['Project scheduling', 'Resource management', 'Perpetual license'],
  },
]

export const getProduct = (id: string | null) => products.find((p) => p.id === id)

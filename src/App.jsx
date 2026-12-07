const profileLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/sai-aung-kyaw-myint-126458376/' },
  { label: 'GitHub', href: 'https://github.com/saiaungkyawmyint477-del' },
]

const navigation = [
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]

const skillGroups = [
  {
    title: 'Programming and web development',
    items: ['Python', 'JavaScript', 'HTML and CSS'],
    tools: 'React, Tailwind CSS, Git, VS Code',
  },
  {
    title: 'Networking',
    items: ['IPv4 subnetting and VLSM', 'VLANs and OSPF', 'DHCP, DNS and NAT / PAT', 'SSH and failover testing'],
    tools: 'Cisco Packet Tracer',
  },
  {
    title: 'Security assessment',
    items: ['System and vulnerability assessment', 'Evidence collection and documentation', 'CVSS assessment and recommended fixes'],
    tools: 'Kali Linux, Nmap, Gobuster, Nikto',
  },
  {
    title: 'Digital forensics',
    items: ['Browser and image artefact analysis', 'Deleted-file and file-slack examination', 'Evidence interpretation and reporting'],
    tools: 'Autopsy, HxD, Oracle VirtualBox',
  },
  {
    title: 'Linux system administration',
    items: ['Static and DHCP client profiles', 'Client connectivity and service checks', 'RAID 5 and persistent mounting'],
    tools: 'CentOS Stream 9, NetworkManager, mdadm, XFS, VirtualBox',
  },
  {
    title: 'Access controls and documentation',
    items: ['Management access restrictions', 'Permitted and denied access tests', 'Verification records and troubleshooting logs'],
    tools: 'Cisco access lists, SSH, zone-based firewall policies',
  },
]

const projects = [
  {
    id: 'network-security',
    category: 'NETWORK SECURITY',
    title: 'Secure enterprise network (NWS)',
    context: 'Individual academic assignment · Cisco Packet Tracer',
    summary: 'Configured access restrictions, network segmentation, and redundant paths in a simulated enterprise network. Tested permitted and denied access and documented troubleshooting and recovery.',
    tags: ['Access controls', 'Zone-based firewall', 'HSRP'],
    work: [
      'Separated management and user VLANs from a DMZ, and configured zone-based firewall policies, SSH-only management access, and source-based access lists.',
      'Verified that a management client could SSH to a distribution switch while a user-VLAN client was refused. Recorded the tests as evidence of the access restriction.',
      'Configured HSRP, OSPF, and primary/backup ISP paths. Tested web, email, and PAT operation during primary-link failure and checked recovery.',
      'Investigated DHCP reply and FTP data-connection problems, adjusted the relevant policies, and recorded the checks and retest results in a troubleshooting log.',
    ],
    outcome: 'The report records 24 verification checks covering configuration, access restrictions, services, and failover. The work was completed in a Packet Tracer simulation.',
    relevance: 'Checking access against defined rules, documenting evidence, and investigating service issues: foundations relevant to access reviews and operational support.',
    evidence: [
      { src: '/projects/nws-ssh-allowed.webp', alt: 'Packet Tracer management PC successfully connected to the distribution switch using SSH.', caption: 'Permitted access: management client reaches the switch CLI.' },
      { src: '/projects/nws-ssh-blocked.webp', alt: 'Packet Tracer user PC receives Connection refused by remote host when attempting SSH to the distribution switch.', caption: 'Denied access: the user-VLAN client cannot open the same SSH connection.' },
      { src: '/projects/nws-topology.webp', alt: 'Supplied Packet Tracer topology with management and user devices, distribution switches, firewalls, a DMZ, and primary and backup ISP paths.', caption: 'Supplied lab topology used for my configuration and testing.' },
    ],
  },
  {
    id: 'linux-administration',
    category: 'LINUX SYSTEM ADMINISTRATION',
    title: 'Linux client and RAID 5 (SADS)',
    context: 'Group academic project · My contribution: client VM and storage',
    summary: 'Prepared a CentOS Stream 9 client, documented connectivity and service checks, and configured a three-disk RAID 5 array with persistent mounting.',
    tags: ['CentOS Stream 9', 'NetworkManager', 'mdadm / XFS'],
    work: [
      'Configured the client hostname and separate static and DHCP NetworkManager profiles in an isolated VirtualBox network, retaining a fallback configuration.',
      'Documented client-side ping, SSH, Apache, and DHCP-reservation checks. The DHCP service and server-side reservation were configured by a teammate.',
      'Created a three-disk software RAID 5 array with mdadm, formatted it with XFS, and configured UUID-based mounting in /etc/fstab.',
      'Checked array health and read/write operation, validated mounting before reboot, and documented the post-reboot array and mount checks.',
    ],
    outcome: 'The supplied screenshots show a clean RAID 5 array with three active members and the XFS filesystem mounted at /raid5. The report records client service tests and persistent-mount verification.',
    relevance: 'Systematic system checks, configuration documentation, and troubleshooting. My contribution covered client and storage administration within the group project.',
    evidence: [
      { src: '/projects/sads-raid-health.webp', alt: 'mdadm output showing RAID level 5, clean state, three active devices, and zero failed devices.', caption: 'Array health: three active members and zero failed devices.' },
      { src: '/projects/sads-reboot-check.webp', alt: 'Linux lsblk and proc mdstat output showing the XFS RAID array mounted at raid5 and all three members active.', caption: 'Documented post-reboot check: the array is active and mounted at /raid5.' },
    ],
  },
  {
    id: 'enterprise-network',
    category: 'NETWORKING',
    title: 'Enterprise network simulation',
    context: 'Individual academic project · Cisco Packet Tracer',
    summary: 'Configured a segmented enterprise network and documented connectivity, services, and WAN failover tests.',
    tags: ['Packet Tracer', 'VLANs', 'OSPF'],
    work: [
      'Planned addressing with VLSM and configured VLANs, trunks, multi-area OSPF, DHCP, DNS, and dynamic PAT.',
      'Applied SSH administration and unused-port shutdown; documented end-to-end connectivity and primary/backup WAN checks.',
    ],
  },
  {
    id: 'security-assessment',
    category: 'SECURITY ASSESSMENT',
    title: 'Web penetration-testing lab',
    context: 'EC-Council case study · Authorised course laboratory',
    summary: 'Documented four vulnerabilities in an authorised EC-Council case-study lab, including SQL injection and unsafe file upload.',
    tags: ['Kali Linux', 'Nmap', 'CVSS'],
    work: [
      'Used service enumeration and manual testing to validate web vulnerabilities and a Linux privilege-escalation path within the assigned scope.',
      'Reported evidence and CVSS v3.1 assessments for two critical, one high, and one medium finding; recommended fixes and recorded test-file cleanup.',
    ],
  },
  {
    id: 'digital-forensics',
    category: 'DIGITAL FORENSICS',
    title: 'Digital forensics investigation',
    context: 'Group academic investigation',
    summary: 'Contributed browser, image, deleted-file, and file-slack analysis to a team case report.',
    tags: ['Autopsy', 'HxD', 'Evidence analysis'],
    work: [
      'Examined image and thumbnail artefacts, browser history, cached HTML, and selected file-slack data using Autopsy and HxD.',
      'Worked with classmates to combine findings into a team report, documenting evidential limits and distinguishing user-profile activity from proof of who operated the device.',
    ],
  },
]

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700'

export default function App() {
  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <a href="#main-content" className={`sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:p-4 ${focusRing}`}>
        Skip to content
      </a>

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
          <a href="#top" className={`w-fit rounded text-lg font-bold tracking-tight text-slate-900 ${focusRing}`}>
            SAKM<span className="text-blue-700">.</span>
          </a>
          <nav aria-label="Main navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} className={`rounded text-slate-600 hover:text-blue-700 ${focusRing}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
        <section aria-labelledby="intro-heading" className="overflow-hidden rounded-3xl border border-blue-100 bg-blue-50 p-6 sm:p-10 lg:p-12">
          <p className="text-sm font-semibold tracking-widest text-blue-800">CYBERSECURITY &amp; DIGITAL FORENSICS</p>
          <div className="mt-7">
            <div className="min-w-0">
              <h1 id="intro-heading" className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Sai Aung Kyaw Myint</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-700">
                Cybersecurity & Digital Forensics student at Temasek Polytechnic, graduating in 2028. My projects cover network access controls, Linux system administration, security assessment, and digital forensics. I am interested in applying these foundations to identity and access management, system support, and governance, risk and compliance.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className={`rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 ${focusRing}`}>Explore my projects</a>
                <a href="#contact" className={`rounded-lg border border-blue-300 bg-white px-5 py-3 font-semibold text-blue-800 hover:bg-blue-100 ${focusRing}`}>Get in touch</a>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-6 pt-16">
          <h2 id="projects-heading" className="mt-2 text-3xl font-bold tracking-tight">Selected projects</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">Academic projects showing my contribution, testing evidence, and lessons from troubleshooting. Start with NWS and SADS for examples of access controls and system support.</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <p className="text-xs font-bold tracking-widest text-blue-700">{project.category}</p>
                <h3 className="mt-3 text-xl font-bold leading-snug">{project.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{project.context}</p>
                <p className="mt-4 leading-relaxed text-slate-600">{project.summary}</p>
                <ul aria-label={`${project.title} technologies`} className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => <li key={tag} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-800">{tag}</li>)}
                </ul>
                <details className="mt-6 border-t border-slate-100 pt-4">
                  <summary className={`cursor-pointer rounded font-semibold text-blue-800 ${focusRing}`}>My contribution &amp; evidence</summary>
                  <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-relaxed text-slate-600">
                    {project.work.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {project.outcome && <p className="mt-4 text-sm leading-relaxed text-slate-600"><span className="font-semibold text-slate-900">Results: </span>{project.outcome}</p>}
                  {project.relevance && <p className="mt-4 text-sm leading-relaxed text-slate-600"><span className="font-semibold text-slate-900">What this demonstrates: </span>{project.relevance}</p>}
                  {project.evidence && (
                    <div className="mt-5 space-y-5">
                      <p className="text-sm font-semibold text-slate-900">Evidence from my project report</p>
                      {project.evidence.map((item) => (
                        <figure key={item.src}>
                          <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${item.caption}`} className={`block rounded-lg ${focusRing}`}>
                            <img src={item.src} alt={item.alt} loading="lazy" className="h-auto w-full rounded-lg border border-slate-200" />
                          </a>
                          <figcaption className="mt-2 text-xs leading-relaxed text-slate-500">{item.caption} Select the image to view full size.</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </details>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-6 pt-16">
          <h2 id="skills-heading" className="mt-2 text-3xl font-bold tracking-tight">Skills</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">Alongside my technical skills, I work with classmates on group projects, present findings in class, and explain results clearly. My work experience has also developed my practical problem-solving skills.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <article key={group.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => <li key={item} className="rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700">{item}</li>)}
                </ul>
                <p className="mt-4 text-sm leading-relaxed text-slate-600"><span className="font-semibold">Tools: </span>{group.tools}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-6 pt-16">
          <h2 id="experience-heading" className="mt-2 text-3xl font-bold tracking-tight">Work experience</h2>
          <article className="mt-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h3 className="text-xl font-bold">Sheraton Tower Hotel</h3>
            <p className="mt-3 font-semibold text-blue-800">Audio visual support · May 2025–present</p>
            <ul className="mt-4 max-w-3xl list-disc space-y-3 pl-5 leading-relaxed text-slate-600">
              <li>Supported audio visual delivery for more than 200 weddings and for conference meetings.</li>
              <li>Troubleshot and resolved sound system and visual display issues during weddings and conferences.</li>
            </ul>
          </article>
        </section>

        <section id="education" aria-labelledby="education-heading" className="scroll-mt-6 pt-16">
          <h2 id="education-heading" className="mt-2 text-3xl font-bold tracking-tight">Education</h2>
          <div className="mt-7 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6 sm:px-8">
            <article className="py-6">
              <p className="text-sm font-semibold text-blue-700">2025–PRESENT · EXPECTED GRADUATION 2028</p>
              <h3 className="mt-2 text-xl font-bold">Temasek Polytechnic</h3>
              <p className="mt-2 text-slate-600">Diploma in Cybersecurity &amp; Digital Forensics · Singapore</p>
              <p className="mt-3 leading-relaxed text-slate-600"><span className="font-semibold">Relevant modules: </span>Enterprise Networking; Servers Administration and Security; Forensics in Digital Security; Ethical Hacking.</p>
            </article>
          </div>
          <p className="mt-5 text-sm text-slate-600"><span className="font-semibold">Languages: </span>Burmese, English, and Chinese.</p>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="mt-16 scroll-mt-6 rounded-3xl bg-blue-900 p-7 text-white sm:p-10">
          <h2 id="contact-heading" className="text-3xl font-bold">Let’s connect</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-blue-100">For internship opportunities, connect with me on LinkedIn.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {profileLinks.map((link) => (
              <a key={link.label} href={link.href} className="rounded-lg border border-white/40 bg-white px-5 py-3 font-semibold text-blue-900 hover:bg-blue-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">{link.label}</a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-6 text-sm text-slate-600">
          <p>© {new Date().getFullYear()} Sai Aung Kyaw Myint</p>
          <a href="#top" className={`rounded hover:text-blue-700 ${focusRing}`}>Back to top ↑</a>
        </div>
      </footer>
    </div>
  )
}

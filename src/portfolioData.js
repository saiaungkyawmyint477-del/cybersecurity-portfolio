export const skillGroups = [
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

export const projects = [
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
    outcome: 'Documented 24 verification checks covering configuration, access restrictions, services, and failover in the Packet Tracer lab.',
    relevance: 'Access-control verification, network resilience, and systematic troubleshooting supported by recorded test results.',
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
    outcome: 'Documented a healthy three-member RAID 5 array, an XFS filesystem mounted at /raid5, and successful client service and persistent-mount checks.',
    relevance: 'Linux networking, storage administration, and repeatable verification within a shared team environment.',
    evidence: [
      { src: '/projects/sads-raid-health.webp', alt: 'mdadm output showing RAID level 5, clean state, three active devices, and zero failed devices.', caption: 'Array health: three active members and zero failed devices.' },
      { src: '/projects/sads-reboot-check.webp', alt: 'Linux lsblk and proc mdstat output showing the XFS RAID array mounted at raid5 and all three members active.', caption: 'Documented post-reboot check: the array is active and mounted at /raid5.' },
    ],
  },
  {
    id: 'enterprise-network',
    category: 'ENTERPRISE NETWORKING',
    title: 'Enterprise network design (ENNK)',
    context: 'Individual academic project · Topology Y · Cisco Packet Tracer',
    summary: 'Planned VLSM addressing and configured departmental VLANs, multi-area OSPF, network services, and primary/backup WAN paths in the assigned Topology Y simulation.',
    tags: ['VLSM / VLANs', 'Multi-area OSPF', 'Dynamic PAT'],
    work: [
      'Divided the assigned private address block using VLSM, configured Engineering and hostel VLANs, and used trunks and router subinterfaces for VLAN connectivity.',
      'Configured DHCP pools and relay, internal OSPF routing, and external DNS, web, and email services. Kept the ISP outside the internal OSPF domain.',
      'Configured primary and backup WAN paths with separate dynamic PAT pools, and documented route selection, interface shutdown/restoration, and translation tables.',
      'Applied SSH-only administration and unused-port shutdown, and documented WLC interfaces, access-point registration, and wireless VLAN troubleshooting.',
    ],
    outcome: 'Report screenshots show OSPF adjacency, active PAT translations, and the backup router default route. The report also records wireless client VLAN/DHCP validation as a follow-up check.',
    relevance: 'IP address planning, routing and switching, service integration, resilient connectivity, and evidence-based troubleshooting.',
    research: [
      'Access control: proposed least-privilege inter-VLAN ACLs, central AAA, and 802.1X authentication.',
      'Latency reduction: proposed measured OSPF tuning, QoS, capacity upgrades, and wireless optimisation.',
    ],
    evidence: [
      { src: '/projects/ennk-topology.webp', alt: 'Assigned Topology Y lab showing departmental networks, Engineering and hostel VLANs, OSPF areas, and two external WAN paths.', caption: 'Assigned Topology Y used for my configuration and verification.' },
      { src: '/projects/ennk-pat.webp', alt: 'Net-Admin router NAT translation table showing internal client sessions mapped to a public address using different source ports.', caption: 'Active dynamic PAT translations on the primary exit router.' },
      { src: '/projects/ennk-backup-route.webp', alt: 'Router7 output showing Serial2/0 up and a static default route through the backup ISP next hop.', caption: 'Backup router interface state and static default route.' },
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


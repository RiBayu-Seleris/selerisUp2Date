export interface TeamMember {
  image: string
  name: string
  position: string
}

export const directorSeniorteams: TeamMember[] = [
  {
    image: new URL('@/assets/images/leadership-teams/rinaldi.png', import.meta.url).href,
    name: 'Rinaldi Anwar',
    position: 'Founder & CEO',
  },
  {
    image: new URL('@/assets/images/leadership-teams/fendy.png', import.meta.url).href,
    name: 'Fendy Setiawan',
    position: 'Chief Technology Officer',
  },
  {
    image: new URL('@/assets/images/leadership-teams/Yudhi.png', import.meta.url).href,
    name: 'Yudhi Novi',
    position: 'Chief Operating Officer',
  },
  {
    image: new URL('@/assets/images/leadership-teams/rizal.png', import.meta.url).href,
    name: 'Rizal Alfaridzi',
    position: 'Chief Product Officer',
  },
  {
    image: new URL('@/assets/images/leadership-teams/remzy.png', import.meta.url).href,
    name: 'Remzy Ramazan',
    position: 'Chief Analytics Officer',
  },
  {
    image: new URL('@/assets/images/leadership-teams/harum.png', import.meta.url).href,
    name: 'Harum Ananda',
    position: 'Chief Research Officer',
  },
  {
    image: new URL('@/assets/images/leadership-teams/prof.png', import.meta.url).href,
    name: 'Prof. Alhadi Bustamam',
    position: 'Senior Advisor',
  },
  {
    image: new URL('@/assets/images/leadership-teams/Benedicta.png', import.meta.url).href,
    name: 'dr. Benedicta E.T, M.Kes',
    position: 'Senior Medical Advisor',
  },
  {
    image: new URL('@/assets/images/leadership-teams/Yurika.png', import.meta.url).href,
    name: 'dr. Yurika Martalia',
    position: 'Medical Advisor',
  },
  {
    image: new URL('@/assets/images/leadership-teams/Febi.png', import.meta.url).href,
    name: 'dr. Febi Revia',
    position: 'Medical Advisor',
  },
]

export const managementTeam: TeamMember[] = [
  {
    image: new URL('@/assets/images/leadership-teams/Zahra.png', import.meta.url).href,
    name: 'Zahra Ulfa',
    position: 'Marketing Manager',
  },
  {
    image: new URL('@/assets/images/leadership-teams/Yusuf.png', import.meta.url).href,
    name: 'Yusuf Rijal',
    position: 'Operation Manager',
  },
  {
    image: new URL('@/assets/images/leadership-teams/Jatra.png', import.meta.url).href,
    name: 'Jatra Randura',
    position: 'Software Engineer',
  },
  {
    image: new URL('@/assets/images/leadership-teams/davva.png', import.meta.url).href,
    name: 'M. Davva Alfaiz',
    position: 'VP Finance & Investment',
  },
]

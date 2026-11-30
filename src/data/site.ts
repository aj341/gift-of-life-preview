// Site-wide content. Edit here, every page picks it up.
// Base-aware links so the site works at a sub-path (GitHub Pages preview) and at the root.
export const B = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
export const to = (p = '') => B + p.replace(/^\//, '');

// Each page's sections are on-page anchors. anchors[i] matches sections[i].
export const nav: { label: string; href: string; sections?: string[]; anchors?: string[] }[] = [
  { label: 'Home', href: to() },
  { label: 'About us', href: to('about/'), sections: ['Our mission', 'Our board', 'Living proof'], anchors: [to('about/#mission'), to('about/#board'), to('about/#stories')] },
  { label: 'News', href: to('news/') },
  { label: 'Organ Donation', href: to('organ-donation/'), sections: ['What is it?', 'Who can donate?', 'Why it matters', 'How to register'], anchors: [to('organ-donation/#what'), to('organ-donation/#who'), to('organ-donation/#why'), to('organ-donation/#how')] },
  { label: 'Events', href: to('events/'), sections: ['Tickets', 'On the day', 'Sponsor a hole'], anchors: [to('events/#tickets'), to('events/#day'), to('events/#sponsor')] },
  { label: 'Sponsorship', href: to('sponsorship/'), sections: ['Our sponsors', 'How to sponsor', 'Corporate partnerships'], anchors: [to('sponsorship/#sponsors'), to('sponsorship/#packages'), to('sponsorship/#corporate')] },
  { label: 'Contact us', href: to('contact/') },
];
export const donateHref = to('donate/');
export const ticketsPage = to('events/#tickets');

export const social = {
  instagram: { label: 'Instagram', handle: '@giftoflifefoundation', href: 'https://www.instagram.com/giftoflifefoundation/' },
  facebook: { label: 'Facebook', handle: 'GiftOfLifeFoundationAU', href: 'https://www.facebook.com/GiftOfLifeFoundationAU/' },
};

export const donateLife = 'https://www.donatelife.gov.au/register';
export const email = 'info@giftoflife.com.au';

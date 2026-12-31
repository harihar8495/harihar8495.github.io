/* Google Analytics for every page. Change the Measurement ID here only. */
const GA_ID = 'G-9VZR8QMSB2';
if (GA_ID) {
  const s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  gtag('js', new Date()); gtag('config', GA_ID);
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return;
    if (a.href.includes('wa.me')) gtag('event', 'whatsapp_click');
    else if (a.href.startsWith('mailto:')) gtag('event', 'email_click');
    else if (a.href.includes('linkedin.com')) gtag('event', 'linkedin_click');
  });
}

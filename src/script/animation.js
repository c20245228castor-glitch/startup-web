const sections = document.querySelectorAll('[data-reveal]');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (sections.length && !prefersReducedMotion && 'IntersectionObserver' in window) {
	document.body.classList.add('motion-ready');

	const observer = new IntersectionObserver(
		(entries, currentObserver) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					currentObserver.unobserve(entry.target);
				}
			}
		},
		{ threshold: 0.12 },
	);

	sections.forEach((section) => observer.observe(section));
} else {
	sections.forEach((section) => section.classList.add('is-visible'));
}

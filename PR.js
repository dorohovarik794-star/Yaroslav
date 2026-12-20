window.addEventListener('click', function (event) {
	const action = event.target.dataset.action;

	if (action === 'plus' || action === 'minus') {
		const counterWrapper = event.target.closest('.counter-wrapper');
		if (!counterWrapper) return;

		const counter = counterWrapper.querySelector('[data-counter]');
		if (!counter) return;

		if (action === 'plus') {
			counter.innerText = ++counter.innerText;
		}

		if (action === 'minus') {
			if (parseInt(counter.innerText, 10) > 1) {
				counter.innerText = --counter.innerText;
			}
		}
	}
});

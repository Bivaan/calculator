(() => {
	const displayEl = document.getElementById('display');
	const subEl = document.getElementById('subdisplay');

	let current = '0';
	let previous = null;
	let op = null;
	let waitingForNew = false;

	function updateDisplay(){
		displayEl.textContent = current;
		subEl.textContent = previous !== null && op ? `${previous} ${op}` : '';
	}

	function clearAll(){
		current = '0'; previous = null; op = null; waitingForNew = false; updateDisplay();
	}

	function inputNumber(num){
		if(waitingForNew){ current = num; waitingForNew = false; }
		else if(current === '0' && num !== '.') current = num;
		else current = current + num;
		updateDisplay();
	}

	function inputDecimal(){
		if(waitingForNew){ current = '0.'; waitingForNew = false; }
		else if(!current.includes('.')) current += '.';
		updateDisplay();
	}

	function handleOperator(nextOp){
		const value = parseFloat(current);
		if(op && !waitingForNew){
			const result = compute();
			current = String(result);
			previous = result;
		} else {
			previous = value;
		}
		op = nextOp;
		waitingForNew = true;
		updateDisplay();
	}

	function compute(){
		const prev = parseFloat(previous);
		const curr = parseFloat(current);
		if(isNaN(prev) || isNaN(curr)) return curr;
		switch(op){
			case '+': return prev + curr;
			case '−': return prev - curr;
			case '×': return prev * curr;
			case '÷': return curr === 0 ? 'Error' : prev / curr;
			default: return curr;
		}
	}

	function handleEquals(){
		if(op == null) return;
		const result = compute();
		current = String(result);
		previous = null; op = null; waitingForNew = true;
		updateDisplay();
	}

	function handlePercent(){
		const val = parseFloat(current);
		if(isNaN(val)) return;
		current = String(val / 100);
		updateDisplay();
	}

	function handleNegate(){
		if(current === '0') return;
		if(current.startsWith('-')) current = current.slice(1);
		else current = '-' + current;
		updateDisplay();
	}

	document.querySelectorAll('.buttons button').forEach(btn => {
		btn.addEventListener('click', () => {
			if(btn.dataset.number !== undefined){
				inputNumber(btn.dataset.number);
				return;
			}
			const action = btn.dataset.action;
			switch(action){
				case 'decimal': inputDecimal(); break;
				case 'clear': clearAll(); break;
				case 'negate': handleNegate(); break;
				case 'percent': handlePercent(); break;
				case 'operator': handleOperator(btn.textContent.trim()); break;
				case 'equals': handleEquals(); break;
			}
		});
	});

	// Initialize
	clearAll();
})();


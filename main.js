
class LottoGenerator extends HTMLElement {
    constructor() {
        super();
        const shadow = this.attachShadow({ mode: 'open' });

        const wrapper = document.createElement('div');
        wrapper.setAttribute('class', 'lotto-machine');

        const title = document.createElement('h1');
        title.textContent = 'Lotto Number Generator';

        const numbersDisplay = document.createElement('div');
        numbersDisplay.setAttribute('class', 'numbers');

        const button = document.createElement('button');
        button.textContent = 'Generate Numbers';
        button.addEventListener('click', () => this.generateNumbers(numbersDisplay));

        const style = document.createElement('style');
        style.textContent = `
            .lotto-machine {
                text-align: center;
                padding: 2rem;
                border-radius: 10px;
                background-color: #fff;
                box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            }
            .numbers {
                display: flex;
                justify-content: center;
                gap: 10px;
                margin: 20px 0;
            }
            .number {
                display: flex;
                justify-content: center;
                align-items: center;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                background-color: #eee;
                font-size: 1.5rem;
                font-weight: bold;
            }
            button {
                padding: 10px 20px;
                border: none;
                border-radius: 5px;
                background-color: #4CAF50;
                color: white;
                font-size: 1rem;
                cursor: pointer;
            }
        `;

        shadow.appendChild(style);
        shadow.appendChild(wrapper);
        wrapper.appendChild(title);
        wrapper.appendChild(numbersDisplay);
        wrapper.appendChild(button);

        this.generateNumbers(numbersDisplay);
    }

    generateNumbers(display) {
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }

        display.innerHTML = '';
        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        for (const number of sortedNumbers) {
            const numberDiv = document.createElement('div');
            numberDiv.setAttribute('class', 'number');
            numberDiv.textContent = number;
            numberDiv.style.backgroundColor = this.getColor(number);
            display.appendChild(numberDiv);
        }
    }

    getColor(number) {
        if (number <= 10) return '#f9e45b'; // yellow
        if (number <= 20) return '#5b9ef9'; // blue
        if (number <= 30) return '#f95b5b'; // red
        if (number <= 40) return '#888'; // gray
        return '#5bf975'; // green
    }
}

customElements.define('lotto-generator', LottoGenerator);

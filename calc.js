let calculator = function() {

    let menuItems = document.querySelectorAll('.calc-container li');
    let calcInput = document.querySelector('.calc__input');


    let editInput = function() {
        calcInput.readOnly = true;
        let isEditable = false;

        calcInput.addEventListener('pointerdown', (event) => {
                if (!isEditable) {
                event.preventDefault();
            }
        });

        calcInput.addEventListener('dblclick', () => {
            
            isEditable = true;
            calcInput.readOnly = false;
            calcInput.focus();

            if(isEditable) {
                calcInput.addEventListener('keydown', function(event) {

                    let key = event.key;

                    let allowedKeys = ['+', '-', '*', '/', '.', 'Enter', 'Backspace', 'ArrowLeft', 'ArrowRight'];

                    let isNumber = !isNaN(Number(key)) && key !== ' ';
                    let isAllowed = isNumber || allowedKeys.includes(key);

                    if (!isAllowed) {
                        event.preventDefault();
                        return;
                    }

                    if(key == 'Enter' && calcInput.value != '') {
                        event.target.classList.add('enter');
                        showPressedBtns(event);
                    }
                    
                });
            }
        });

    
    };

    editInput();

    let handleInputAction = function(value) {
        let action = [...value];
        let regexp = /\D/;
    
        let res = action.filter(char => regexp.test(char) && char != '.');
        let act = res[0] || null;
        return act;
    };


    let actionOpt = null;
 
    let showPressedBtns = function(event) {

        let li = event.target;
    
        if(li.classList.contains('digit') || li.classList.contains('action')) {
            calcInput.value += li.innerText;
        }

        if(li.localName == 'input') {
            let foundAction = handleInputAction(li.value);

            if(foundAction) {
                actionOpt = foundAction;
                getActionChoseResult(li);
            }
        }


        if(li.classList.contains('action') && li.innerText !== '%' && li.innerText !== '.') {
            actionOpt = li.innerText;
        }

        if(li.innerText == '%') {
            let digitsArr = calcInput.value.split('%')[0].split(actionOpt).map(item => Number(item));
            let result = getPercent(digitsArr);
            showActionResult(result);
            return;
        }
        
        getActionChoseResult(li);
    }

    let getActionChoseResult = function(li) {
    
        let actionResult;
        let digitsArr = calcInput.value.split(actionOpt).map(item => Number(item));
        
        console.log(digitsArr);
    
        if((li.classList.contains('equals') || li.classList.contains('enter')) && calcInput.value != '') {

            switch(actionOpt) {
                case '+': 
                    actionResult = add(digitsArr);
                break;
                case '−': 
                case '-':
                    actionResult = substract(digitsArr);
                break;
                case 'x':
                case '*': 
                    actionResult = multiply(digitsArr);
                break;
                case '÷': 
                case '\/':
                    actionResult = divide(digitsArr);
                break;
            }

            showActionResult(actionResult);
        }

    };

    let showActionResult = function(actionResult) {
        calcInput.value = actionResult;
    };

    let clearCalc = function() {
        calcInput.value = '';
    };
    
    let add = function(array) {
        let result = array.reduce((accum, item) => accum + item, 0);
        return result;
    };

    let substract = function(array) {
        let result = array.reduce((accum, item) => accum - item);
        return result;
    };

    let multiply = function(array) {
        let result = array.reduce((accum, item) => accum * item);
        return Number(result.toFixed(4));
    };

    let divide = function(array) {

        let result = array.reduce(function(accum, item) {
            let value = accum / item;
            return (value % 1 === 0) ? value : Number(value.toFixed(4));
        });

        if(result == Infinity) return 'Ошибка';
        return result;
    };


    let getPercent = function(array) {
        if(array.length == 1) return array[0] / 100;
        return (array[0] * array[1]) / 100;
    };

    menuItems.forEach(function(item) {
        item.classList.add('calc__menu-item');

        if(isFinite(Number(item.innerHTML)) && item.innerHTML != '') {
            item.classList.add('digit');
        };

        if(isNaN(item.innerHTML) && item.innerHTML != '=' && item.innerHTML != 'C') {
            item.classList.add('action');
        };

        if(isNaN(item.innerHTML) && item.innerHTML == '=') {
            item.classList.add('equals');
        };

        if(isNaN(item.innerHTML) && item.innerHTML == 'C') {
            item.classList.add('clear-btn');
            item.addEventListener('click', clearCalc);
        };

        item.addEventListener('click', showPressedBtns);
    });

};

calculator();



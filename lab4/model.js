class Model {
  constructor() {
    this.clear();
  }

  clear() {
    this.operand1 = null;
    this.operator = null;
    this.displayValue = '0';
    this.expression = '';
    this.waitingForNewValue = false;
  }

  appendNumber(num) {
    if (this.waitingForNewValue) {
      this.displayValue = num;
      this.waitingForNewValue = false;
    } else {
      this.displayValue = this.displayValue === '0'
        ? num
        : this.displayValue + num;
    }
  }

  setOperator(op) {
    if (this.operator && !this.waitingForNewValue) {
      this.calculate();
    }

    this.operand1 = parseFloat(this.displayValue);
    this.operator = op;
    this.expression = this.displayValue + " " + op;
    this.waitingForNewValue = true;
  }

  calculate() {
    if (!this.operator) return;

    const operand2 = parseFloat(this.displayValue);

    if (this.operator === '/' && operand2 === 0) {
      this.displayValue = "Eroare";
      this.expression = "";
      this.operator = null;
      return;
    }

    let result;

    switch (this.operator) {
      case '+': result = this.operand1 + operand2; break;
      case '-': result = this.operand1 - operand2; break;
      case '*': result = this.operand1 * operand2; break;
      case '/': result = this.operand1 / operand2; break;
    }

    this.displayValue = result.toString();
    this.expression = "";
    this.operator = null;
    this.waitingForNewValue = true;
  }
}
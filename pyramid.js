function pyramid(n) {
    for (let i = 0; i < n; i++) {
        let row = "";

        for (let s = 0; s < n - i - 1; s++) {
            row += " ";
        }

        for (let j = 0; j < 2 * i + 1; j++) {
            row += "*";
        }

        console.log(row);
    }
}

let n = Number(prompt("Enter number to print pyramid: "));
pyramid(n);
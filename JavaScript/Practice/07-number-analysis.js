// Number analysis | 2026-12-16

{
    const numbers = [5, 12, 8, 20, 3, 15, 7, 25];
    const calculateSum = (numbers) => {
        let totalSum = 0;
        let count = 0;
        for (let i = 0; i < numbers.length; i++) {
            if (numbers[i] > 10) {
                totalSum += numbers[i];
                count++;
            }
        }

        console.log(count);
        return totalSum;
    };

    console.log(calculateSum(numbers));
}

{
    const numbers = [4, 7, 12, 15, 20, 23, 30, 9];
    const classifyNumbers = (numbers) => {
        let evenNumbers = 0;
        let greaterThanTen = 0;
        let evenAndGreater = 0;
        for (let i = 0; i < numbers.length; i++) {
            if (numbers[i] % 2 === 0) {
                evenNumbers++;
            }
            if (numbers[i] > 10) {
                greaterThanTen++;
            }
            if (numbers[i] % 2 === 0 && numbers[i] > 10) {
                evenAndGreater++;
            }

        }

        return {
            evenCount: evenNumbers,
            greaterThanTenCount: greaterThanTen,
            evenAndGreaterCount: evenAndGreater
        };
    };

    console.log(JSON.stringify(classifyNumbers(numbers), null, 4));
}

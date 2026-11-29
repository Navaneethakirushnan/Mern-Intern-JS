function countCharacters(word) {
    const result = {};

    for (let char of word) {
        if (result[char]) {
            result[char]++;
        } else {
            result[char] = 1;
        }
    }

    console.log(result);
}

countCharacters("banana");
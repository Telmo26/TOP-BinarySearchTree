function merge(a, b) {
    let result = [];
    let aIndex = 0;
    let bIndex = 0;
    while (aIndex < a.length && bIndex < b.length) {
        if (a[aIndex] <= b[bIndex]) {
            result.push(a[aIndex]);
            aIndex++;
        } else {
            result.push(b[bIndex]);
            bIndex++;
        }
    }

    while (aIndex < a.length) {
        result.push(a[aIndex]);
        aIndex++;
    }

    while (bIndex < b.length) {
        result.push(b[bIndex]);
        bIndex++;
    }

    return result;
}

function mergeSortStep(array, left, right) {
    if (right - left <= 1) return [array[left]]

    let middle = Math.round((right + left) / 2);

    let sortedLeft = mergeSortStep(array, left, middle);
    let sortedRight = mergeSortStep(array, middle, right);

    return merge(sortedLeft, sortedRight);
}

export const mergeSort = (array) => mergeSortStep(array, 0, array.length);
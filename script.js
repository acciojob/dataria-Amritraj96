//your JS code here. If required.
function mergeSortedRecords(emilyRecords, oliverRecords) {
    let combinedRecords = [];
    let i = 0; // Pointer for Emily's records
    let j = 0; // Pointer for Oliver's records

    // Traverse both arrays and copy the smaller element
    while (i < emilyRecords.length && j < oliverRecords.length) {
        if (emilyRecords[i] <= oliverRecords[j]) {
            combinedRecords.push(emilyRecords[i]);
            i++;
        } else {
            combinedRecords.push(oliverRecords[j]);
            j++;
        }
    }

    // If there are remaining elements in Emily's records, add them
    while (i < emilyRecords.length) {
        combinedRecords.push(emilyRecords[i]);
        i++;
    }

    // If there are remaining elements in Oliver's records, add them
    while (j < oliverRecords.length) {
        combinedRecords.push(oliverRecords[j]);
        j++;
    }

    return combinedRecords;
}

// --- Example Usage ---
const emily = [1, 3, 5, 8];
const oliver = [2, 4, 6, 7, 9];

console.log("Combined Records:", mergeSortedRecords(emily, oliver));
// Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]
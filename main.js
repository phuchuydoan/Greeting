function createGreeting(firstname, lastname, timeOfDay) {
    return `${getGreeting(timeOfDay)} ${formatName(firstname, lastname)}`;
}

function formatName(firstname, lastname) {
    return `${firstname} ${lastname}`;
}

function getGreeting(timeOfDay) {
    if (timeOfDay === 'morning') {
        return 'Good morning,';
    } else if (timeOfDay === 'afternoon') {
        return 'Good afternoon,';
    }
    return 'Good evening,';
}

// input examples
console.log(createGreeting('Ava', 'Stone', 'morning'));
console.log(createGreeting('Noah', 'Kim', 'evening'));
console.log(createGreeting('Mina', 'Patel', 'afternoon'));
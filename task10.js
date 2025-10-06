const phoneList = {
    Mykyta: '+380555555555',
    Vlad: '38066666666666',
};

const findPhoneByNumber = (name) => {
    for (const key in phoneList) {
        if (key === name) {
            return phoneList[key];
        };
    };
    return ("Not found");
};

console.log(findPhoneByNumber('Dmytro'));
// первая задача
const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('{"name": "Анна", "age": 18}');
    }, 2000);
});

promise
    .then((data) => {
        const user = JSON.parse(data);
        console.log(user);
    })
    .catch((error) => {
        console.log("Ошибка:", error);
    });

// вторая задача
    function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.7) {
                resolve('{"id": 1, "name": "Анна"}');
            } else {
                reject(new Error("Ошибка сервера"));
            }
        }, 1500);
    });
}

getUser()
    .then((data) => {
        const user = JSON.parse(data);
        console.log(user);
    })
    .catch((error) => {
        console.log(error.message);
    });
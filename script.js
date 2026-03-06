const getComputerChoice (max) {

    const choice = Math.floor(Math.random() * max);

    if (choice=== 0) {
        console.log('Rock');
    } else if (choice === 1) {
        console.log('Paper');
    } else {
    console.log('Scissors');
    }
};

const getHumanChoice() {

}
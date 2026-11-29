function once() {
    let called = false;

    return function() {
        if (!called) {
            console.log("Function called successfully!");
            called = true;
        } else {
            console.log("Function already called!");
        }
    };
}

const runOnce = once();

runOnce();
runOnce();
runOnce();
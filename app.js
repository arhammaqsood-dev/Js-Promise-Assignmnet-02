function fetch1() {
  return new Promise(res => setTimeout(() => res("Application Submitted"), 500));
}

function fetch2(prev) {
  return new Promise(res => setTimeout(() => res(prev + " → Under Review"), 500));
}

function fetch3(prev) {
  return new Promise(res => setTimeout(() => res(prev + " → You are Selected :)"), 500));
}

fetch1()
  .then(result => {
    return fetch2(result);
  })
  .then(result => {
    return fetch3(result);
  })
  .then(final => console.log(final));
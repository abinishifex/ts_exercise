function fetchCourse(): Promise<string> {
    return Promise.resolve("TypeScript Course Loaded");
}

async function showCourse() {

    const  result = await fetchCourse();
    console.log(result);
}

showCourse();
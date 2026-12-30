fetch('/getallcourses')
  .then((res) => {
    if (!res.ok) {
      throw new Error(`Could not load courses (${res.status})`)
    }
    return res.json()
  })
  .then((courses) => {
    document.getElementById('grid').innerHTML = courses
      .map((course) => `<article class="course"><div class="cbody"><h3>${course.name}</h3><p class="desc">${course.description}</p><span class="price">₹${course.price}</span></div></article>`)
      .join('')
  })
  .catch((error) => {
    console.error('Failed to load courses:', error)
  })

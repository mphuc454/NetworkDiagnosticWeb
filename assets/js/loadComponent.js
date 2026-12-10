fetch('sidebar.html')
.then(res => res.text())
.then(data => {
    document.getElementById('loadsidebar').innerHTML = data;
})
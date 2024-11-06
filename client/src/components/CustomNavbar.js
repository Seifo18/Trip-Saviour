function CustomNavbar() {
  return (
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <a class="navbar-brand" href="#">Navbar</a>
        <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav">
            <li class="nav-item active">
                <a class="nav-link" href="#">Home <span class="sr-only">(current)</span></a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="/activities">Activities</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="/itineraries">Itineraries</a>
            </li>
            <li class="nav-item">
                <a class="nav-link" href="/historical-places">Historical Places</a>
            </li>
            </ul>
        </div>
        </nav>
  );
}
export default CustomNavbar;
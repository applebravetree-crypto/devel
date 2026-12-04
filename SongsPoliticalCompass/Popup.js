var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
var genreNames = {
    "pop":"pop",
    "popular":"popular",
    "ragtime":"ragtime",
    "western":"western",
    "hiphop":"hip-hop",
    "piano":"piano",
    "house":"house",
    "poprock":"pop-rock",
    "softrock":"soft-rock",
    "njs":"new-jack-swing",
    "funk":"funk",
    "metal":"metal",
    "pop":"pop",
    "synthpop":"synth-pop",
    "country":"country",
    "rock":"rock",
    "dancerock":"dance-rock",
    "countryrock":"country-rock",
    "gothrock":"goth-rock",
    "punk":"punk",
    "postpunk":"post-punk",
    "grunge":"grunge",
    "newwave":"new-wave",
    "coldwave":"coldwave",
    "walkawaynewwave":"&quot;Walk Away&quot; new-wave",
    "funkrock":"funk-rock",
    "electronic":"electronic",
    "dance":"dance",
    "disco":"disco",
    "R&B":"R&B",
    "blues":"blues",
    "soul":"soul",
    "folk":"folk",
}
var linkBySite = {
    "yt": ["youtube.com/watch?v="],
}
var artLinkBySite = {
    "g": ["genius.com/artists/"],
    "d": ["discogs.com/artist/"],
    "f": ["facebook.com/"],
    "yt": ["youtube.com/@"],
    "lw": ["lostwaves-finest.fandom.com/wiki/"],
    "b": [".bandcamp.com"],
    "/": [""],
}
function tornadoClicked(e) {
    console.log(e)
    var prop = e.sourceTarget.feature.properties
    var txtTime = ""
    var txtDate = ""
    var txtArtists = "<tr><th>Artists</th><td>"
    var txtUpdDate = prop.update[2] + " " + monthNames[prop.update[1]-1] + " " + prop.update[0]
    var txtGenre = ""
    var txtSubgenre = ""
    var txtLength = ""
    var txtLink = ""
    if (prop.release[1] != -99 && prop.release[2] != -99) {
        txtDate = prop.release[2] + " " + monthNames[prop.release[1]-1] + " " + prop.release[0]
    }
    if (prop.release[1] != -99 && prop.day != -99) {
        txtDate = prop.release[2] + " " + monthNames[prop.release[1]-1] + " " + prop.release[0]
    }
    if (prop.release[1] != -99 && prop.release[2] == -99) {
        txtDate = monthNames[prop.release[1]-1] + " " + prop.release[0]
    }
    if (prop.release[1] == -99 && prop.release[2] != -99) {
        txtDate = prop.release[2] + " ??? " + prop.release[0]
    }
    if (prop.release[1] == -99 && prop.release[2] == -99) {
        txtDate = prop.release[0]
    }
    if (prop.subgenre[0] != "") {
        txtSubgenre = "<tr><th>Subgenre</th><td>"
    }
    if (prop.length != -99) {
        txtLength = "<tr><th>Length</th><td>" + prop.length + " sec</td></tr> "
    }
    prop.subgenre.forEach(subgenre => {
        if (prop.subgenre[0] == subgenre) {
            txtSubgenre += genreNames[subgenre]
        } else {
            txtSubgenre += ", " + genreNames[subgenre]
        }
    });
    prop.artists.forEach(artist => {
        var artistL = artist[0]
        if (artist[2]) {
            artistL = artist[2]
        }
        if (prop.artists[0] == artist) {
            txtArtists += "<a target='_blank' href='https://" + artLinkBySite[artist[1]] + artistL + "'>" + artist[0] + "</a>"
        } else {
            txtArtists += ", <a target='_blank' href='https://" + artLinkBySite[artist[1]] + artistL + "'>" + artist[0] + "</a>"
        }
    });
    txtLink = "https://" + linkBySite[prop.link[0]] + prop.link[1]
    txtLink = "<tr><th>Source</th><td><a target='_blank' href='" + txtLink + "'>" + txtLink + "</a></td></tr> "
    txtSubgenre += "</td></tr> "
    txtArtists += "</td></tr> "
    var quot = "&quot;"
    if (prop.title == "[?]") {
        quot=""
    }
    L.popup()
        .setLatLng(e.latlng)
        .setContent("<table><thead><tr><th class='popup_header_" + prop.genre + "' colspan='99'><h2>" + quot + prop.title + quot + " (" + prop.release[0] + ")</h2></th></tr></thead> <tbody>" + txtArtists + " <tr><th>Released</th><td>" + txtTime + txtDate + "</td></tr> <tr><th>Last updated</th><td>" + txtUpdDate + "</td></tr> <tr><th>Genre</th><td>" + genreNames[prop.genre] + "</td></tr> " + txtSubgenre + txtLength + txtLink + "</tbody><table>")
        .openOn(map);
    console.log(e.latlng["lat"])
    allLats.push(e.latlng["lat"])
    averageLocationPopup.setLatLng(e.latlng).addTo(map);
}

import {
    MapContainer,
    TileLayer,
    Marker,
    Popup
} from "react-leaflet";

import L from "leaflet";


const busIcon = new L.Icon({

    iconUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",

    shadowUrl:
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",

    iconSize: [25, 41],

    iconAnchor: [12, 41]

});


export default function BusMap() {

    return (

        <div className="map-frame">

            <MapContainer
                center={[17.6868, 83.2185]}
                zoom={12}
                style={{ height: "100%", width: "100%" }}
            >

                <TileLayer

                    attribution="&copy; OpenStreetMap"

                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"

                />

                <Marker
                    position={[17.6868, 83.2185]}
                    icon={busIcon}
                >

                    <Popup>BUS MITRA demo bus</Popup>

                </Marker>

                <Marker
                    position={[17.72, 83.30]}
                    icon={busIcon}
                >

                    <Popup>Route R-102</Popup>

                </Marker>

            </MapContainer>

        </div>

    );

}

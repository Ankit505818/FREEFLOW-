var APP_DATA = {
  "scenes": [
    {
      "id": "0-freeflow1",
      "name": "freeflow1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.5877413592088914,
        "pitch": -0.0020731777659932504,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -2.255574128666339,
          "pitch": 0.23801456841736623,
          "rotation": 0,
          "target": "1-freeflow2"
        },
        {
          "yaw": 1.648748746873716,
          "pitch": 0.29112191782391506,
          "rotation": 0,
          "target": "2-freeflow3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-freeflow2",
      "name": "freeflow2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -2.8679952256183583,
        "pitch": -0.019090813579937915,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -0.2700131490855018,
          "pitch": 0.008558498292051908,
          "rotation": 0,
          "target": "2-freeflow3"
        },
        {
          "yaw": -1.1776948228309934,
          "pitch": 0.23083606321984362,
          "rotation": 0,
          "target": "0-freeflow1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-freeflow3",
      "name": "freeflow3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.05114711676091943,
        "pitch": 0.05565801821706451,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": -0.9436934578780587,
          "pitch": 0.21929192075509363,
          "rotation": 0,
          "target": "0-freeflow1"
        },
        {
          "yaw": -1.7330265034704802,
          "pitch": 0.08894738957678072,
          "rotation": 0,
          "target": "1-freeflow2"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};

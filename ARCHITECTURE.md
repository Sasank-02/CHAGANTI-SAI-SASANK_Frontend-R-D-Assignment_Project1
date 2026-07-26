# Collaborative Canvas Architecture

## 1. System Overview

Collaborative Canvas is a real-time multi-user drawing platform that enables multiple users to interact with a shared HTML5 canvas.

The application follows a client-server event-driven architecture.

The frontend handles:

- User input processing
- Canvas rendering
- Drawing operations
- Performance monitoring
- UI interactions

The backend handles:

- WebSocket communication
- Room management
- User tracking
- Drawing state management
- Session persistence


---

# 2. High-Level Architecture


```
                         User Browser


              +----------------------------+

              |      HTML5 Canvas          |

              |                            |

              |  Drawing Engine            |

              |  Touch/Mouse Handler       |

              |  Shape Renderer            |

              |  Performance Monitor       |

              +-------------+--------------+

                            |

                            |

                    WebSocket Connection

                            |

                            |

              +-------------v--------------+

              |       Node.js Server       |

              |                            |

              |       Socket.io            |

              |                            |

              +-------------+--------------+

                            |

          +-----------------+------------------+

          |                 |                  |

          v                 v                  v


   Room Manager     Drawing State       Persistence Layer


          |                 |                  |

          v                 v                  v


    User Sessions    Operation History   JSON Storage

```

---

# 3. Data Flow Diagram

## Drawing Event Flow


```
User Mouse/Touch Input

          |

          v

Canvas Event Handler

          |

          v

Create Drawing Operation

          |

          v

Serialize Operation Data

          |

          v

WebSocket Client

          |

          v

Socket.io Server

          |

          v

Update Room Drawing State

          |

          v

Save Session

          |

          v

Broadcast Event

          |

          v

Connected Clients

          |

          v

Canvas Rendering

```

---

# 4. Frontend Architecture


## Components


```
client/

├── canvas.js

│       Handles canvas rendering,
│       drawing operations,
│       shapes and objects


├── websocket.js

│       Handles server communication


├── main.js

│       Initializes application
│       and UI controls


├── tools.js

│       Handles drawing tools


├── media.js

│       Handles image uploads


└── performance.js

        Handles FPS and latency metrics

```

---

# 5. Backend Architecture


```
server/

├── server.js

│       WebSocket server
│       Event handling


├── rooms.js

│       Room creation
│       User management


├── drawing-state.js

│       Operation history
│       Undo/Redo management


└── database.js

        Session persistence

```

---

# 6. WebSocket Protocol

The application uses Socket.io for bidirectional real-time communication.

All communication happens using event-based messages.


---

# Client To Server Messages


## Join Room

Event:

```
join-room
```

Purpose:

Allows a user to join a collaboration room.


Data:

```json
{
    "roomId":"team-room"
}
```

---

## Drawing Event

Event:

```
draw
```

Purpose:

Sends a drawing operation to the server.


Data:

```json
{
    "id":12345,
    "type":"brush",
    "color":"#000000",
    "width":5,
    "points":[]
}
```

---

## Cursor Movement

Event:

```
cursor-move
```

Purpose:

Shares current cursor position with other users.


Data:

```json
{
    "x":200,
    "y":150
}
```

---

## Undo Request

Event:

```
undo
```

Purpose:

Removes the latest drawing operation.


---

## Redo Request

Event:

```
redo
```

Purpose:

Restores the previously removed operation.


---

# Server To Client Messages


## Canvas State

Event:

```
canvas-state
```

Purpose:

Loads existing room drawing history when a user joins.


---

## Remote Drawing

Event:

```
draw
```

Purpose:

Broadcasts new drawing operations.


---

## User Updates

Event:

```
users-update
```

Purpose:

Updates online collaborator list.


---

## Cursor Update

Event:

```
cursor-update
```

Purpose:

Displays other users' cursor locations.


---

# 7. Drawing Operation Model


Every drawing action is converted into an operation object.


Example structure:


```json
{
    "id":"operation-id",

    "type":"rectangle",

    "color":"#FF0000",

    "width":5,

    "start":{
        "x":100,
        "y":100
    },

    "end":{
        "x":200,
        "y":200
    }
}
```


Operations are immutable after creation.

This allows consistent synchronization between multiple users.

---

# 8. Undo / Redo Strategy


## Operation Based History


Instead of storing complete canvas images, the system stores drawing operations.


Example:


```
Operation History


[
 Stroke A,

 Stroke B,

 Rectangle C

]

```


---

## Undo Process


```
User clicks Undo

        |

Server removes latest operation

        |

Operation moved to redo stack

        |

Updated state broadcast

        |

All clients redraw canvas

```

---

## Redo Process


```
User clicks Redo

        |

Server restores operation

        |

Operation added back to history

        |

Broadcast to clients

        |

Canvas updated

```

---

## Global Undo Handling

Undo is global across the room.

The latest committed operation is removed regardless of the user who created it.

This approach guarantees:

- Same state for all users
- Simple synchronization
- No conflicting histories


---

# 9. Conflict Resolution Strategy


The system uses an operation-based conflict resolution approach.


Each drawing action is independent.


Example:


```
User A creates Circle

          +

User B creates Line

          +

User C creates Text


          |

Final Canvas State

```


Advantages:

- Operations do not overwrite each other.
- Simultaneous drawing is supported.
- Canvas state remains consistent.


---

# 10. Room Isolation Architecture


Each room maintains independent:


```
Room

|

+-- Users

|

+-- Drawing Operations

|

+-- Undo Stack

|

+-- Session File

```


Example:


```
Room A

Users:
- User 1
- User 2


Canvas:
Project Design



Room B

Users:
- User 3
- User 4


Canvas:
Planning Board

```

Changes in one room never affect another room.

---

# 11. Persistence Architecture


Session storage flow:


```
Drawing Operation

        |

Drawing State Manager

        |

Database Layer

        |

JSON Session File

```


Stored information:

- Room ID
- Drawing operations
- Update timestamp


Storage location:


```
server/sessions/
```

---

# 12. Performance Decisions


## Request Animation Frame


The application uses:

```
requestAnimationFrame()
```

for smooth rendering.


Benefits:

- Better frame rate
- Reduced unnecessary redraws
- Synchronized browser rendering


---

## Event Optimization


Instead of sending every mouse movement:


```
Mouse Event

     |

Collect Points

     |

Create Operation

     |

Send Batch

```


This reduces:

- Network traffic
- Server processing
- Rendering overhead


---

## Layer-Based Rendering


The canvas is logically divided into:


```
Permanent Drawing Layer

          +

Temporary Preview Layer

          +

Cursor Layer

```


Benefits:

- Faster updates
- Less canvas clearing
- Better responsiveness


---

# 13. Mobile Touch Architecture


Touch events are converted into the same format as mouse events.


Flow:


```
Touch Start

      |

Coordinate Conversion

      |

Drawing Operation

      |

WebSocket Event

      |

Remote Rendering

```

Supported devices:

- Smartphones
- Tablets
- Stylus devices


---

# 14. Performance Monitoring


The system tracks:


## FPS

Calculated using:

```
requestAnimationFrame()
```


Measures rendering performance.


---

## Latency

Calculated using:


```
Ping Time

        -

Pong Response Time

```


Measures WebSocket response delay.


---

## Active Users

Maintained through room user tracking.


---

# 15. Security Considerations


Current implementation:

- Room-based isolation
- Unique user IDs
- Server-side state validation


Future improvements:

- User authentication
- Permission management
- Encrypted communication
- Rate limiting


---

# 16. Scalability Improvements


Future architecture improvements:


- Replace JSON storage with PostgreSQL/MongoDB
- Use Redis for distributed WebSocket state
- Implement CRDT-based collaboration
- Add cloud deployment
- Add load balancing


---

# 17. Known Technical Limitations


- Large canvas histories may increase memory usage.
- Image sharing increases WebSocket payload size.
- JSON storage is suitable for development but not production-scale usage.
- Advanced collaborative algorithms are not implemented.


---

# Conclusion

The Collaborative Canvas application demonstrates a complete real-time distributed drawing system using:

- HTML5 Canvas
- Vanilla JavaScript
- Node.js
- Socket.io
- Event-based synchronization
- Operation-based state management

The architecture provides a foundation for scalable collaborative applications similar to online whiteboards and design platforms.
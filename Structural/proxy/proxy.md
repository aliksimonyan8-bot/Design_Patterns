

Write a concise TypeScript Proxy pattern example for a parking gate. Use `string[]` (not `Set`) for stored and cached license plates, normalize input with `.trim().toUpperCase()`, check the cache and database before calling `RealParkingGate.openForPlate()`, and return status strings without throwing errors.

+--------------------------------------+
|             <<interface>>            |
|                 Gate                 |
+--------------------------------------+
| + openForPlate(plateNumber: string)  |
|     : string                         |
+--------------------------------------+
                   ^
                   | implements
         +---------+---------+
         |                   |
+--------------------+  +------------------------------+
|  RealParkingGate   |  |       ParkingGateProxy       |
+--------------------+  +------------------------------+
| - plateNumbers     |  | - gate: RealParkingGate      |
|     : string[]     |  | - allowedPlatesCache         |
+--------------------+  |     : string[]               |
| + getPlateNumber   |  +------------------------------+
|     (plateNumber:  |  | + openForPlate(plateNumber:  |
|      string)       |  |      string): string         |
|      : boolean     |  +------------------------------+
| + openForPlate     |                 |
|     (plateNumber:  |                 | delegates to
|      string)       |                 v
|      : string      |  +------------------------------+
+--------------------+  |       RealParkingGate        |
                        +------------------------------+
                        classDiagram
    class Gate {
        <<interface>>
        +openForPlate(plateNumber: string) string
    }

    class RealParkingGate {
        -plateNumbers: string[]
        +getPlateNumber(plateNumber: string) boolean
        +openForPlate(plateNumber: string) string
    }

    class ParkingGateProxy {
        -gate: RealParkingGate
        -allowedPlatesCache: string[]
        +openForPlate(plateNumber: string) string
    }

    Gate <|.. RealParkingGate : implements
    Gate <|.. ParkingGateProxy : implements
    ParkingGateProxy --> RealParkingGate : delegates to

// Abstract class for input devices
abstract class InputDevice {
  // Method that must be implemented by subclasses
  abstract inputData(): string;
}

// Abstract class for processors
abstract class Processor {
  // Method to process data
  abstract processData(data: string): string;
}

// Abstract class for data storage
abstract class DataStorage {
  // Store data method
  abstract storeData(data: string): void;

  // Retrieve stored data
  abstract retrieveData(): string;
}

// Abstract class for output devices
abstract class OutputDevice {
  // Output data method
  abstract outputData(data: string): void;
}

// Concrete implementation of an input device (Keyboard)
class Keyboard extends InputDevice {
  // Simulates entering data using a keyboard
  inputData(): string {
    return "Data from Keyboard";
  }
}

// Concrete implementation of a processor (Intel Chip)
class IntelChip extends Processor {
  // Processes the incoming data
  processData(data: string): string {
    return `Intel processing: ${data}`;
  }
}

// Concrete implementation of storage (Internal Memory)
class InternalMemory extends DataStorage {
  // Private variable to store data internally
  private memory: string = "";

  // Stores data in memory
  storeData(data: string): void {
    this.memory = data;
    console.log("Stored in Internal Memory.");
  }

  // Retrieves stored data
  retrieveData(): string {
    return this.memory;
  }

  // Getter for memory
  get getMemory(): string {
    return this.memory;
  }

  // Setter for memory
  set setMemory(data: string) {
    this.memory = data;
  }
}

// Concrete implementation of an output device (Monitor)
class Monitor extends OutputDevice {
  // Displays the processed data
  outputData(data: string): void {
    console.log(`Displaying on Monitor: ${data}`);
  }
}

// Computer class that combines all components
class Computer {

  // Private variables for encapsulation
  private _color: string;
  private _dimensions: { width: number; height: number };

  // Constructor that initializes computer components
  constructor(
    public inputDevice: InputDevice,
    public processor: Processor,
    public storage: DataStorage,
    public outputDevice: OutputDevice,
    color: string = "Grey", // default color
    dimensions: { width: number; height: number } = { width: 80, height: 50 } // default size
  ) {
    this._color = color;
    this._dimensions = dimensions;
  }

  // Getter for color
  get color(): string {
    return this._color;
  }

  // Setter for color
  set color(newColor: string) {
    this._color = newColor;
  }

  // Getter for dimensions
  get dimensions(): { width: number; height: number } {
    return this._dimensions;
  }

  // Setter for dimensions
  set dimensions(newDimensions: { width: number; height: number }) {
    this._dimensions = newDimensions;
  }

  // Method to get input from the input device
  input(): string {
    return this.inputDevice.inputData();
  }

  // Method to process the input data
  process(data: string): string {
    return this.processor.processData(data);
  }

  // Method to store processed data
  store(data: string): void {
    this.storage.storeData(data);
  }

  // Method to send data to the output device
  output(data: string): void {
    this.outputDevice.outputData(data);
  }

  // Method that runs the whole computer system
  runSystem() {
    const rawData = this.input();        // Get input
    const processed = this.process(rawData); // Process input
    this.store(processed);               // Store processed data
    this.output(processed);              // Display output
  }
}

// Creating a Computer object with its components
const myPC = new Computer(
  new Keyboard(),      // Input device
  new IntelChip(),     // Processor
  new InternalMemory(),// Storage
  new Monitor()        // Output device
);

// Running the computer system
myPC.runSystem();

// Using getters and setters
console.log(myPC.color); // Getter for color
myPC.color = "Black";    // Setter to change color
console.log(myPC.color);
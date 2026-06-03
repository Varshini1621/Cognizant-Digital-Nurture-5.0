/* ==========================================================================
   1. JAVASCRIPT BASICS & SETUP (Exercise 1)
   ========================================================================== */
console.log("Welcome to the Community Portal");
alert("The Community Portal page is fully loaded!");

/* ==========================================================================
   2. SYNTAX, DATA TYPES, AND OPERATORS (Exercise 2)
   ========================================================================== */
const eventName = "Annual Tech Synergy Conference";
const eventDate = "October 24, 2026";
let availableSeats = 120;

let eventSummary = `Event: ${eventName} | Date: ${eventDate} | Remaining Seats: ${availableSeats}`;
console.log(eventSummary);

availableSeats--;
console.log("--- Registration Activity Triggered ---");
console.log(`Updated Seats Available: ${availableSeats}`);

/* ==========================================================================
   3. CONDITIONALS, LOOPS, AND ERROR HANDLING (Exercise 3)
   ========================================================================== */
const communityEvents = [
    { name: "Alumni Networking Mixer", seats: 15, isPast: false, category: "Networking" },
    { name: "AI & Robotics Workshop", seats: 0, isPast: false, category: "Technical" },
    { name: "Green Campus Planting Drive", seats: 50, isPast: false, category: "Social" },
    { name: "Winter Coding Hackathon 2025", seats: 0, isPast: true, category: "Technical" }
];

console.log("--- Displaying Valid & Open Events ---");
communityEvents.forEach(event => {
    if (event.isPast) {
        console.log(`[HIDDEN] "${event.name}" - This event has already taken place.`);
    } else if (event.seats <= 0) {
        console.log(`[HIDDEN] "${event.name}" - Registration Closed (Sold Out).`);
    } else {
        console.log(`[DISPLAYED] "${event.name}" is active! Seats available: ${event.seats}`);
    }
});

function registerUserForEvent(event) {
    try {
        console.log(`\nAttempting registration process for: "${event.name}"...`);
        if (event.isPast) {
            throw new Error("Registration failed: Cannot register for a past event.");
        }
        if (event.seats <= 0) {
            throw new Error("Registration failed: No seats available. This event is sold out.");
        }
        event.seats--;
        console.log(`Success! Seat confirmed for "${event.name}". Remaining capacity: ${event.seats}`);
    } catch (error) {
        console.error(`[ERROR CAUGHT] ${error.message}`);
    }
}

/* ==========================================================================
   4. FUNCTIONS, SCOPE, CLOSURES, HIGHER-ORDER FUNCTIONS (Exercise 4)
   ========================================================================== */
function addEvent(name, seats, isPast, category) {
    const newEvent = { name, seats, isPast, category };
    communityEvents.push(newEvent);
    console.log(`[SYSTEM] New event added successfully: "${name}" under [${category}]`);
}

function filterEvents(callbackCondition) {
    return communityEvents.filter(callbackCondition);
}

const openTechnicalEventsMatcher = event => event.category === "Technical" && !event.isPast;

function createCategoryTracker(categoryName) {
    let registrationCount = 0;
    return {
        registerUser: function(event) {
            if (event.category === categoryName && event.seats > 0 && !event.isPast) {
                event.seats--;
                registrationCount++;
                console.log(`[CLOSURE SUCCESS] User registered for ${event.name}. Total [${categoryName}] Registrations: ${registrationCount}`);
            } else {
                console.log(`[CLOSURE NOTICE] Cannot track registration for "${event.name}". Either data does not match category [${categoryName}] or booking rules failed.`);
            }
        },
        getRegistrationTotal: function() {
            return registrationCount;
        }
    };
}

/* ==========================================================================
   5. OBJECTS AND PROTOTYPES (Exercise 5)
   ========================================================================== */
class PortalEvent {
    constructor(name, date, seats, category) {
        this.name = name;
        this.date = date;
        this.seats = seats;
        this.category = category;
    }
}

PortalEvent.prototype.checkAvailability = function() {
    return this.seats > 0;
};

console.log("\n--- Executing Exercise 5 Core Tasks ---");
const customWorkshop = new PortalEvent("Cybersecurity Defense Bootcamp", "November 12, 2026", 45, "Technical");
console.log(`Is "${customWorkshop.name}" accepting registrations? -> ${customWorkshop.checkAvailability() ? "Yes, seats open!" : "No, full!"}`);

console.log("\nListing Object Schema Properties using Object.entries():");
Object.entries(customWorkshop).forEach(([key, value]) => {
    console.log(`Property Key: "${key.toUpperCase()}" ----> Instance Value: ${value}`);
});

/* ==========================================================================
   9. ASYNC JS & 10. MODERN JAVASCRIPT FEATURES (Exercises 9 & 10)
   ========================================================================== */

// Global tracking variables for filter architectures
let activeCategoryFilter = "All";
let activeSearchQuery = "";
let hasInteractedOrRequested = false;

// Exercise 10 Task A: Use let and const globally (completed throughout)
// Initialize our local state storage repository as empty; it will be filled via API
let portalEventsList = []; 

/**
 * Exercise 9 Task C: Helper utility to toggle a visual UI rendering spinner layout 
 */
function toggleLoadingSpinner(showSpinner) {
    const dashboardContainer = document.querySelector("#eventsContainer");
    if (!dashboardContainer) return;

    if (showSpinner) {
        dashboardContainer.innerHTML = `
            <div id="spinner-element" style="width: 100%; text-align: center; padding: 40px; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <div style="width: 50px; height: 50px; border: 5px solid #f3f3f3; border-top: 5px solid #3b82f6; border-radius: 50%; animation: spin 1s linear infinite;"></div>
                <p style="margin-top: 15px; color: #64748b; font-style: italic;">Fetching remote community event listings securely...</p>
                <style>
                    @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
                </style>
            </div>
        `;
    }
}

/**
 * Exercise 9 Task A & B: Mock JSON API Endpoint Simulator using Promises, .then() and .catch()
 * Exercise 10 Task A: Uses Default Parameters (fallback Delay set to 1500ms if omitted)
 */
function fetchEventsWithOldPromise(fallbackDelay = 1500) {
    console.log("[SYSTEM] Initializing stream fetch via standard Promise pipeline...");
    
    return new Promise((resolve, reject) => {
        // Simulating standard API server latency
        setTimeout(() => {
            const mockNetworkSuccess = true; // Toggle to false manually to test .catch() branch
            
            if (mockNetworkSuccess) {
                const mockJSONPayload = [
                    { id: 101, title: "AI & Robotics Boot Camp", category: "Technical", seats: 12, date: "June 15" },
                    { id: 102, title: "Summer Jazz Sunset Live", category: "Music", seats: 45, date: "June 20" },
                    { id: 103, title: "Artisanal Baking Masterclass", category: "Workshop", seats: 0, date: "June 22" },
                    { id: 104, title: "Classical Violin Symphony", category: "Music", seats: 20, date: "July 05" },
                    { id: 105, title: "Rock Anthem Festival", category: "Music", seats: 35, date: "July 12" }
                ];
                resolve(mockJSONPayload);
            } else {
                reject(new Error("HTTP Service Error: Failed to pull dataset from remote node gateway."));
            }
        }, fallbackDelay);
    });
}

/**
 * Exercise 9 Task C: Rewrite using async/await structural syntax rules
 */
async function loadPortalDataWorkflow() {
    toggleLoadingSpinner(true);
    try {
        console.log("[SYSTEM] Async/Await engine waiting for repository resolution...");
        
        // Execution waits cleanly here while spinner runs
        const structuralPayload = await fetchEventsWithOldPromise(1200); 
        
        portalEventsList = structuralPayload;
        console.log("[ASYNC SUCCESS] Array updated locally from server data stream.");
    } catch (networkException) {
        console.error(`[ASYNC EXCEPTION CAUGHT] Processing fallback: ${networkException.message}`);
        portalEventsList = []; // Fallback to safe empty state
    } finally {
        toggleLoadingSpinner(false);
        renderFilteredDashboard(); // Build final layout interface
    }
}

/**
 * Core Render Engine refactored to comply with advanced ES6 specifications
 */
function renderFilteredDashboard() {
    const dashboardContainer = document.querySelector("#eventsContainer");
    if (!dashboardContainer) return;
    
    // If the spinner or preview state logic is running, don't wipe it out
    if (document.getElementById("spinner-element")) {
        dashboardContainer.innerHTML = "";
    }

    // Feature: Preview state cover block layout configuration
    if (!hasInteractedOrRequested) {
        dashboardContainer.innerHTML = `
            <div style="width: 100%; text-align: center; padding: 40px 20px; background: #f8fafc; border: 2px dashed #cbd5e1; border-radius: 8px;">
                <h4 style="margin-bottom: 10px; color: #334155;">Discover Upcoming Portal Activities</h4>
                <p style="color: #64748b; margin-bottom: 20px;">Filter by category, search by name, or click below to view all options.</p>
                <button id="explore-all-btn" class="btn-submit" style="display: inline-block; width: auto; padding: 10px 24px;">Explore All Events</button>
            </div>
        `;
        document.getElementById("explore-all-btn").addEventListener("click", () => {
            hasInteractedOrRequested = true;
            loadPortalDataWorkflow(); // Trigger Async data download sequence on explicit click request
        });
        return;
    }

    // Exercise 10 Task C: Use Spread Operator (...) to clone the master collection array before filtering
    const isolatedClonedCollection = [...portalEventsList];

    // Filter structural operations executing on the cloned array slice instance
    const visibleEvents = isolatedClonedCollection.filter(event => {
        const matchesCategory = (activeCategoryFilter === "All" || event.category === activeCategoryFilter);
        const matchesSearch = event.title.toLowerCase().includes(activeSearchQuery.toLowerCase()) || 
                              event.category.toLowerCase().includes(activeSearchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    if (visibleEvents.length === 0) {
        dashboardContainer.innerHTML = `<p style="width: 100%; text-align: center; color: #6c757d; font-style: italic; margin-top: 20px;">No upcoming community events match your search filters.</p>`;
        return;
    }

    visibleEvents.forEach(event => {
        // Exercise 10 Task B: Destructure individual variable details directly out from object schema context properties
        const { id, title, category, seats, date } = event;

        const cardWrapper = document.createElement("div");
        cardWrapper.className = "eventCard";
        cardWrapper.innerHTML = `
            <h3>${category} Selection</h3>
            <span class="event-desc">${title}</span>
            <p style="margin-top: 10px;">Date: <strong>${date}</strong></p>
            <p>Seats Left: <span id="seat-metric-${id}" class="highlight">${seats}</span></p>
            <div class="action-buttons" style="margin-top: 15px;">
                <button id="reg-btn-${id}" class="btn-submit">${seats > 0 ? "Register" : "Sold Out"}</button>
                <button id="cancel-btn-${id}" class="btn-clear hidden">Cancel</button>
            </div>
        `;
        dashboardContainer.appendChild(cardWrapper);

        const registerBtn = cardWrapper.querySelector(`#reg-btn-${id}`);
        const cancelBtn = cardWrapper.querySelector(`#cancel-btn-${id}`);

        if (seats <= 0) {
            registerBtn.disabled = true;
            registerBtn.style.backgroundColor = "#cbd5e1";
        } else {
            registerBtn.addEventListener("click", () => handlePortalBooking(id));
        }
        cancelBtn.addEventListener("click", () => handlePortalCancellation(id));
    });
}

/* ==========================================================================
   TRANSACTION ENGINE HOOKSETS
   ========================================================================== */
function handlePortalBooking(targetEventId) {
    const targetObject = portalEventsList.find(e => e.id === targetEventId);
    if (targetObject && targetObject.seats > 0) {
        targetObject.seats--;
        const seatElement = document.getElementById(`seat-metric-${targetEventId}`);
        const regBtn = document.getElementById(`reg-btn-${targetEventId}`);
        const cancelBtn = document.getElementById(`cancel-btn-${targetEventId}`);
        if (seatElement) seatElement.textContent = targetObject.seats;
        if (regBtn) regBtn.classList.add("hidden");
        if (cancelBtn) cancelBtn.classList.remove("hidden");
    }
}

function handlePortalCancellation(targetEventId) {
    const targetObject = portalEventsList.find(e => e.id === targetEventId);
    if (targetObject) {
        targetObject.seats++;
        const seatElement = document.getElementById(`seat-metric-${targetEventId}`);
        const regBtn = document.getElementById(`reg-btn-${targetEventId}`);
        const cancelBtn = document.getElementById(`cancel-btn-${targetEventId}`);
        if (seatElement) seatElement.textContent = targetObject.seats;
        if (regBtn) regBtn.classList.remove("hidden");
        if (cancelBtn) cancelBtn.classList.add("hidden");
    }
}

/* ==========================================================================
   GLOBAL MOUNT RUNNER
   ========================================================================== */
window.addEventListener("DOMContentLoaded", () => {
    const categoryDropdownNode = document.querySelector("#categoryFilter");
    if (categoryDropdownNode) {
        categoryDropdownNode.addEventListener("change", function(e) {
            activeCategoryFilter = e.target.value; 
            if (!hasInteractedOrRequested) {
                hasInteractedOrRequested = true;
                loadPortalDataWorkflow();
            } else {
                renderFilteredDashboard(); 
            }
        });
    }

    const searchInputNode = document.querySelector("#searchFilter");
    if (searchInputNode) {
        searchInputNode.addEventListener("keydown", function(e) {
            if (e.key === "Enter") {
                activeSearchQuery = e.target.value;
                if (!hasInteractedOrRequested) {
                    hasInteractedOrRequested = true;
                    loadPortalDataWorkflow();
                } else {
                    renderFilteredDashboard();
                }
            }
        });
    }

    // Run preview layout instantiation view
    renderFilteredDashboard();
});
/* ==========================================================================
   11. WORKING WITH FORMS (Form Capture, Inversion & Inline Reporting)
   ========================================================================== */

/**
 * Global helper function to initialize and pop open the modal workspace view frame
 */
function openRegistrationFormModal(eventId, eventTitle) {
    document.getElementById("formEventId").value = eventId;
    document.getElementById("modalEventTitle").textContent = `Sign-Up for: ${eventTitle}`;
    
    // Reset inputs and clear legacy error visibility markers
    document.getElementById("portalSignUpForm").reset();
    document.querySelectorAll("[id^='err-']").forEach(el => el.style.display = "none");
    
    document.getElementById("registrationModal").style.display = "flex";
}

// Bind close button layout click handler
document.getElementById("closeModalBtn").addEventListener("click", () => {
    document.getElementById("registrationModal").style.display = "none";
});

/**
 * Core Form Listener Interceptor Engine
 */
document.getElementById("portalSignUpForm").addEventListener("submit", function(event) {
    // Task B: Prevent default page reload behavior on form processing
    event.preventDefault();

    // Task A: Capture fields dynamically using the form.elements collection structure
    const formFields = this.elements;
    const nameValue = formFields["userName"].value.trim();
    const emailValue = formFields["userEmail"].value.trim();
    const targetEventIdValue = formFields["targetEventId"].value;

    // Track state validity flags
    let formIsValid = true;

    // Clear previous inline text error blocks safely
    document.querySelectorAll("[id^='err-']").forEach(el => el.style.display = "none");

    // Task C: Validate inputs and render errors inline
    // Check 1: Validate name field contents
    if (nameValue === "") {
        const nameErrorNode = document.getElementById("err-userName");
        nameErrorNode.textContent = "Full name configuration requirement cannot be left empty.";
        nameErrorNode.style.display = "block";
        formIsValid = false;
    }

    // Check 2: Validate email formatting against simple regular expression layout matching Rules
    const standardEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!standardEmailRegex.test(emailValue)) {
        const emailErrorNode = document.getElementById("err-userEmail");
        emailErrorNode.textContent = "Please specify a structurally valid operational email address.";
        emailErrorNode.style.display = "block";
        formIsValid = false;
    }

    // Halt submission sequence if validations fail
    if (!formIsValid) {
        console.warn("[FORM VALIDATION FAILURE] Registration stalled due to invalid parameters.");
        return;
    }

    // Processing payload on clean success confirmation
    console.log("[FORM VALIDATION SUCCESS] Collected Form Parameters via form.elements:", {
        eventId: targetEventIdValue,
        name: nameValue,
        email: emailValue
    });

    // Execute internal inventory registration adjustment
    handlePortalBooking(parseInt(targetEventIdValue));

    // Collapse visible operational window frames safely
    document.getElementById("registrationModal").style.display = "none";
});
/* ==========================================================================
   12. AJAX & FETCH API (Simulated Async Network POST Operations)
   ========================================================================== */

/**
 * Main Form Interceptor Hook
 */
document.getElementById("portalSignUpForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const formFields = this.elements;
    const nameValue = formFields["userName"].value.trim();
    const emailValue = formFields["userEmail"].value.trim();
    const targetEventIdValue = formFields["targetEventId"].value;

    // (Validation blocks from Exercise 11 run here. Assuming parameters pass validation...)

    // Assemble the formal registration data payload object
    const registrationPayload = {
        registrantName: nameValue,
        registrantEmail: emailValue,
        eventId: parseInt(targetEventIdValue),
        submissionTime: new Date().toISOString()
    };

    console.log("[AJAX PIPELINE] Validation passed. Dispatching registration payload:", registrationPayload);

    // Call our simulated Fetch API POST function
    await dispatchRegistrationPayload(registrationPayload);
});

/**
 * Simulated Async Fetch API Engine using a POST Architecture
 */
async function dispatchRegistrationPayload(payloadData) {
    const statusBox = document.getElementById("formStatusNotice");
    
    // Step A: Set UI to "Loading State"
    statusBox.style.display = "block";
    statusBox.style.backgroundColor = "#eff6ff"; // Light blue background
    statusBox.style.color = "#1d4ed8";            // Blue text
    statusBox.textContent = "Connecting to remote gateway... Sending payload.";

    try {
        console.log("[FETCH SIMULATION] Executing fetch() POST request stream...");

        // Step B: Use a Promise wrapped in a setTimeout() to simulate real network server latency
        const simulatedResponse = await new Promise((resolve, reject) => {
            setTimeout(() => {
                // Change this variable to 'false' to test how your UI handles a network failure/catch block
                const simulateServerSuccess = true; 

                if (simulateServerSuccess) {
                    // Simulating a successful JSON response packet back from a mock server
                    resolve({
                        status: 201,
                        ok: true,
                        json: async () => ({ success: true, message: "Token generated. Seat reserved successfully!" })
                    });
                } else {
                    // Simulating a server-side exception or database drop
                    reject(new Error("500 Internal Server Error: Connection database write timed out."));
                }
            }, 1500); // 1.5-second processing delay time loop
        });

        // Step C: Parse response and display Success state
        const responseData = await simulatedResponse.json();
        console.log("[FETCH SUCCESS] Received response payload:", responseData);

        statusBox.style.backgroundColor = "#dcfce7"; // Light green background
        statusBox.style.color = "#15803d";            // Green text
        statusBox.textContent = `Success! ${responseData.message}`;

        // Commit state adjustments locally since backend passed verification rules
        handlePortalBooking(payloadData.eventId);

        // Auto-close modal after the user views the success verification notification
        setTimeout(() => {
            document.getElementById("registrationModal").style.display = "none";
            statusBox.style.display = "none";
        }, 2000);

    } catch (networkError) {
        // Step D: Catch error and display Failure state
        console.error("[FETCH FAILURE] Critical operation fault encountered:", networkError.message);
        
        statusBox.style.backgroundColor = "#fee2e2"; // Light red background
        statusBox.style.color = "#b91c1c";            // Red text
        statusBox.textContent = `Submission Failure: ${networkError.message}`;
    }
}
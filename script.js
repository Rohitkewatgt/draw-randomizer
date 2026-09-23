// ==========================================
// TOURNAMENT DATA
// ==========================================

const tournament = {
    name: "",
    participants: [],
    draws: [],
    };

let currentRound = 1;

// ==========================================
// DOM ELEMENTS
// ==========================================

const tournamentNameInput =
    document.getElementById("tournament-name");

const participantList =
    document.getElementById("participant-list");

const participantCount =
    document.getElementById("participant-count");

const emptyMessage =
    document.getElementById("empty-message");

const addParticipantButton =
    document.getElementById("add-participant-btn");

const importParticipantsButton =
    document.getElementById("import-participants-btn");

const participantFileInput =
    document.getElementById("participant-file");

const startTournamentButton =
    document.getElementById("start-tournament-btn");

const setupStatus =
    document.getElementById("setup-status");

const addParticipantModal =
    document.getElementById("add-participant-modal");

const participantNameInput =
    document.getElementById("participant-name");

const participantError =
    document.getElementById("participant-error");

const closeModalButton =
    document.getElementById("close-modal-btn");

const cancelModalButton =
    document.getElementById("cancel-modal-btn");

const confirmAddButton =
    document.getElementById("confirm-add-btn");

    const importModal =
    document.getElementById("import-modal");

const importFileName =
    document.getElementById("import-file-name");

const importSheetSelect =
    document.getElementById("import-sheet");

const importNameColumnSelect =
    document.getElementById("import-name-column");

const importValidCount =
    document.getElementById("import-valid-count");

const importDuplicateCount =
    document.getElementById("import-duplicate-count");

const importInvalidCount =
    document.getElementById("import-invalid-count");

    const importValidLabel =
    document.getElementById("import-valid-label");

const importDuplicateLabel =
    document.getElementById("import-duplicate-label");

const importInvalidLabel =
    document.getElementById("import-invalid-label");

const importPreview =
    document.getElementById("import-preview");

const closeImportModalButton =
    document.getElementById("close-import-modal-btn");

const cancelImportButton =
    document.getElementById("cancel-import-btn");

const confirmImportButton =
    document.getElementById("confirm-import-btn");

    // ==========================================
// PARTICIPANT CREATION
// ==========================================

function createParticipant(name) {

    let id;

    if (
        typeof crypto !== "undefined" &&
        typeof crypto.randomUUID === "function"
    ) {
        id = crypto.randomUUID();
    } else {
        id =
            "participant-" +
            Date.now() +
            "-" +
            Math.random()
                .toString(36)
                .substring(2, 10);
    }

    return {
        id: id,
        name: name.trim(),
        status: "active"
    };

}


// ==========================================
// ADD PARTICIPANT
// ==========================================

function addParticipant(name) {

    const trimmedName = name.trim();

    if (!trimmedName) {
        return;
    }


    // Prevent duplicate names

    const duplicate = tournament.participants.some(
        participant =>
            participant.name.toLowerCase() ===
            trimmedName.toLowerCase()
    );

    if (duplicate) {
        alert("This participant is already on the list.");
        return;
    }


    const participant =
        createParticipant(trimmedName);

    tournament.participants.push(participant);

    renderParticipants();

}


// ==========================================
// REMOVE PARTICIPANT
// ==========================================

function removeParticipant(id) {

    tournament.participants =
        tournament.participants.filter(
            participant => participant.id !== id
        );

    renderParticipants();

}


// ==========================================
// RENDER PARTICIPANTS
// ==========================================

function renderParticipants() {

    participantList.innerHTML = "";


    if (tournament.participants.length === 0) {

        participantList.appendChild(emptyMessage);

    } else {

        tournament.participants.forEach(
            (participant, index) => {

                const row =
                    document.createElement("div");

                row.className = "participant-row";


                const number =
                    document.createElement("span");

                number.className = "participant-number";

                number.textContent =
                    String(index + 1).padStart(2, "0");


                const name =
                    document.createElement("span");

                name.className = "participant-name";

                name.textContent =
                    participant.name;


                const removeButton =
                    document.createElement("button");

                removeButton.className =
                    "remove-participant";

                removeButton.type = "button";

                removeButton.textContent = "×";

                removeButton.title =
                    "Remove participant";


                removeButton.addEventListener(
                    "click",
                    () => removeParticipant(participant.id)
                );


                row.appendChild(number);
                row.appendChild(name);
                row.appendChild(removeButton);

                participantList.appendChild(row);

            }
        );

    }


    updateParticipantCount();
    updateSetupStatus();

}


// ==========================================
// PARTICIPANT COUNT
// ==========================================

function updateParticipantCount() {

    const count =
        tournament.participants.length;

    participantCount.textContent =
        `${count} Participant${count === 1 ? "" : "s"}`;


    startTournamentButton.disabled =
        count < 2;

}

function setupHelpModal() {

    const helpModal =
        document.getElementById("help-modal");

    const closeButton =
        document.getElementById("help-close-button");

    const backdrop =
        helpModal?.querySelector(
            ".help-modal-backdrop"
        );

const setupHelpButton =
    document.getElementById(
        "setup-help-button"
    );

    if (!helpModal) {
        return;
    }

    if (setupHelpButton) {
    setupHelpButton.addEventListener(
        "click",
        () => {
            helpModal.classList.remove("hidden");
        }
    );
}

    function closeHelp() {
        helpModal.classList.add("hidden");
    }


    if (closeButton) {
        closeButton.addEventListener(
            "click",
            closeHelp
        );
    }


    if (backdrop) {
        backdrop.addEventListener(
            "click",
            closeHelp
        );
    }


    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape" &&
                !helpModal.classList.contains("hidden")
            ) {
                closeHelp();
            }

        }
    );
}

// ==========================================
// SETUP STATUS
// ==========================================

function updateSetupStatus() {

    const count =
        tournament.participants.length;


    if (count === 0) {

        setupStatus.textContent =
            "Add participants to begin.";

    } else if (count === 1) {

        setupStatus.textContent =
            "Add at least one more participant.";

    } else {

        setupStatus.textContent =
            `${count} participants ready.`;

    }

}


// ==========================================
// ADD PARTICIPANT MODAL
// ==========================================

function openAddParticipantModal() {

    addParticipantModal.classList.remove("hidden");

    participantNameInput.value = "";
    participantError.textContent = "";

    setTimeout(() => {
        participantNameInput.focus();
    }, 50);

}


function closeAddParticipantModal() {

    addParticipantModal.classList.add("hidden");

    participantNameInput.value = "";
    participantError.textContent = "";

}


// Open modal

addParticipantButton.addEventListener(
    "click",
    openAddParticipantModal
);


// Close buttons

closeModalButton.addEventListener(
    "click",
    closeAddParticipantModal
);

cancelModalButton.addEventListener(
    "click",
    closeAddParticipantModal
);


// Click outside modal

addParticipantModal.addEventListener(
    "click",
    event => {
        if (event.target === addParticipantModal) {
            closeAddParticipantModal();
        }
    }
);


// Add participant

function confirmAddParticipant() {

    const name =
        participantNameInput.value.trim();


    if (!name) {

        participantError.textContent =
            "Please enter a player name.";

        participantNameInput.focus();

        return;
    }


    const duplicate =
        tournament.participants.some(
            participant =>
                participant.name.toLowerCase() ===
                name.toLowerCase()
        );


    if (duplicate) {

        participantError.textContent =
            "This participant is already on the list.";

        participantNameInput.focus();

        return;
    }


    addParticipant(name);

    closeAddParticipantModal();

}


confirmAddButton.addEventListener(
    "click",
    confirmAddParticipant
);

// Enter key

participantNameInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            event.preventDefault();

            confirmAddButton.click();

        }

    }
);


// Escape key

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            !addParticipantModal.classList.contains("hidden")
        ) {

            closeAddParticipantModal();

        }

    }
);

// ==========================================
// FILE IMPORT
// ==========================================

let importedWorkbook = null;
let importedFile = null;
let importedRows = [];
let importedColumnIndex = 0;


// ==========================================
// OPEN IMPORT MODAL
// ==========================================

function openImportModal() {

    importModal.classList.remove("hidden");

}


// ==========================================
// CLOSE IMPORT MODAL
// ==========================================

function closeImportModal() {

    importModal.classList.add("hidden");

    importedWorkbook = null;
    importedFile = null;
    importedRows = [];

    importSheetSelect.innerHTML = "";
    importNameColumnSelect.innerHTML = "";

    importPreview.innerHTML = "";

    confirmImportButton.disabled = true;

}


// ==========================================
// IMPORT FILE SELECTED
// ==========================================

participantFileInput.addEventListener(
    "change",
    event => {

        const file =
            event.target.files[0];

        if (!file) {
            return;
        }

        importedFile = file;

        const reader =
            new FileReader();

        reader.onload = function(event) {

            try {

                const data =
                    new Uint8Array(event.target.result);

                importedWorkbook =
                    XLSX.read(data, {
                        type: "array"
                    });

                prepareImportModal();

            } catch (error) {

                console.error(
                    "Import error:",
                    error
                );

                alert(
                    "The selected file could not be read.\n\n" +
                    "Error: " +
                    error.message
                );

            }

        };

        reader.readAsArrayBuffer(file);

        participantFileInput.value = "";

    }
);

// ==========================================
// PREPARE IMPORT MODAL
// ==========================================

function prepareImportModal() {

    importFileName.textContent =
        importedFile.name;


    importSheetSelect.innerHTML = "";


    importedWorkbook.SheetNames.forEach(
        sheetName => {

            const option =
                document.createElement("option");

            option.value = sheetName;
            option.textContent = sheetName;

            importSheetSelect.appendChild(option);

        }
    );


    // Start with first sheet

    importSheetSelect.selectedIndex = 0;


    loadImportSheet();


    openImportModal();

}


// ==========================================
// LOAD SELECTED SHEET
// ==========================================

function loadImportSheet() {

    const sheetName =
        importSheetSelect.value;


    const worksheet =
        importedWorkbook.Sheets[sheetName];


    importedRows =
        XLSX.utils.sheet_to_json(
            worksheet,
            {
                header: 1,
                defval: ""
            }
        );


    detectNameColumn();

}


// ==========================================
// DETECT NAME COLUMN
// ==========================================

function detectNameColumn() {

    if (
        !importedRows ||
        importedRows.length === 0
    ) {

        importNameColumnSelect.innerHTML = "";

        renderImportPreview();

        return;

    }


    const headers =
        importedRows[0];


    importNameColumnSelect.innerHTML = "";


    headers.forEach(
        (header, index) => {

            const option =
                document.createElement("option");

            option.value = index;

            option.textContent =
                header
                    ? String(header)
                    : `Column ${index + 1}`;

            importNameColumnSelect.appendChild(option);

        }
    );


    importedColumnIndex =
        findBestNameColumn(headers, importedRows);


    importNameColumnSelect.value =
        importedColumnIndex;


    renderImportPreview();

}


// ==========================================
// FIND BEST NAME COLUMN
// ==========================================

function findBestNameColumn(
    headers,
    rows
) {

    const nameKeywords = [
        "name",
        "player",
        "participant",
        "username",
        "user",
        "gamer",
        "gamertag",
        "game tag",
        "ign",
        "discord"
    ];


    const ignoredKeywords = [
        "s.no",
        "serial",
        "number",
        "no.",
        "amount",
        "price",
        "payment",
        "date",
        "time",
        "score",
        "rank",
        "age",
        "id"
    ];


    let bestColumn = 0;
    let bestScore = -Infinity;


    headers.forEach(
        (header, index) => {

            const text =
                String(header)
                    .trim()
                    .toLowerCase();


            let score = 0;


            // Header contains a likely name keyword

            nameKeywords.forEach(
                keyword => {

                    if (text.includes(keyword)) {
                        score += 10;
                    }

                }
            );


            // Header looks like a non-name field

            ignoredKeywords.forEach(
                keyword => {

                    if (text.includes(keyword)) {
                        score -= 15;
                    }

                }
            );


            // Examine actual values

            let textValues = 0;
            let numericValues = 0;


            for (
                let rowIndex = 1;
                rowIndex < Math.min(rows.length, 30);
                rowIndex++
            ) {

                const value =
                    rows[rowIndex]?.[index];


                if (
                    value === undefined ||
                    value === null ||
                    String(value).trim() === ""
                ) {
                    continue;
                }


                if (
                    isNaN(Number(value))
                ) {

                    textValues++;

                } else {

                    numericValues++;

                }

            }


            score += textValues * 0.5;
            score -= numericValues * 1.5;


            if (score > bestScore) {

                bestScore = score;
                bestColumn = index;

            }

        }
    );


    return bestColumn;

}


// ==========================================
// COLUMN CHANGED
// ==========================================

importNameColumnSelect.addEventListener(
    "change",
    () => {

        importedColumnIndex =
            Number(importNameColumnSelect.value);

        renderImportPreview();

    }
);


// ==========================================
// SHEET CHANGED
// ==========================================

importSheetSelect.addEventListener(
    "change",
    () => {

        loadImportSheet();

    }
);


// ==========================================
// PREPARE IMPORT DATA
// ==========================================

function getImportResults() {

    const results = [];

    const duplicates = [];

    const invalid = [];


    const existingNames =
        new Set(
            tournament.participants.map(
                participant =>
                    participant.name.toLowerCase()
            )
        );


    const importedNames =
        new Set();


    for (
        let i = 1;
        i < importedRows.length;
        i++
    ) {

        const value =
            importedRows[i]?.[importedColumnIndex];


        if (
            value === undefined ||
            value === null ||
            String(value).trim() === ""
        ) {

            continue;

        }


        const name =
            String(value).trim();


        const lowerName =
            name.toLowerCase();


        // Ignore obvious summary rows

        const summaryWords = [
            "total",
            "grand total",
            "subtotal",
            "average",
            "avg"
        ];


        if (
            summaryWords.some(
                word =>
                    lowerName === word
            )
        ) {

            invalid.push(name);

            continue;

        }


        // Duplicate already in tournament

        if (existingNames.has(lowerName)) {

            duplicates.push(name);

            continue;

        }


        // Duplicate inside imported file

        if (importedNames.has(lowerName)) {

            duplicates.push(name);

            continue;

        }


        importedNames.add(lowerName);

        results.push(name);

    }


    return {
        results,
        duplicates,
        invalid
    };

}


// ==========================================
// RENDER IMPORT PREVIEW
// ==========================================

function renderImportPreview() {

    const {
        results,
        duplicates,
        invalid
    } = getImportResults();


    importValidCount.textContent =
    results.length;

importDuplicateCount.textContent =
    duplicates.length;

importInvalidCount.textContent =
    invalid.length;


importValidLabel.textContent =
    results.length === 1
        ? "player detected"
        : "players detected";

importDuplicateLabel.textContent =
    duplicates.length === 1
        ? "duplicate skipped"
        : "duplicates skipped";

importInvalidLabel.textContent =
    invalid.length === 1
        ? "row ignored"
        : "rows ignored";

    importPreview.innerHTML = "";


    if (results.length === 0) {

        const empty =
            document.createElement("div");

        empty.className =
            "import-preview-empty";

        empty.textContent =
            "No new participants found.";

        importPreview.appendChild(empty);


        confirmImportButton.disabled = true;

        return;

    }


    results
        .slice(0, 20)
        .forEach(
            (name, index) => {

                const row =
                    document.createElement("div");

                row.className =
                    "import-preview-row";


                const number =
                    document.createElement("span");

                number.className =
                    "import-preview-number";

                number.textContent =
                    String(index + 1)
                        .padStart(2, "0");


                const nameElement =
                    document.createElement("span");

                nameElement.className =
                    "import-preview-name";

                nameElement.textContent =
                    name;


                row.appendChild(number);
                row.appendChild(nameElement);

                importPreview.appendChild(row);

            }
        );


    confirmImportButton.disabled = false;

}


// ==========================================
// CONFIRM IMPORT
// ==========================================

function confirmImportParticipants() {

    const {
        results
    } = getImportResults();


    results.forEach(
        name => {

            tournament.participants.push(
                createParticipant(name)
            );

        }
    );


    renderParticipants();

    closeImportModal();

}


confirmImportButton.addEventListener(
    "click",
    confirmImportParticipants
);

// ==========================================
// IMPORT MODAL BUTTONS
// ==========================================

importParticipantsButton.addEventListener(
    "click",
    () => {

        participantFileInput.click();

    }
);


closeImportModalButton.addEventListener(
    "click",
    closeImportModal
);


cancelImportButton.addEventListener(
    "click",
    closeImportModal
);


importModal.addEventListener(
    "click",
    event => {
        if (event.target === importModal) {
            closeImportModal();
        }
    }
);

// ==========================================
// TOURNAMENT SCREEN
// ==========================================

let tournamentScreen = null;


// ==========================================
// CREATE TOURNAMENT SCREEN
// ==========================================

function createTournamentScreen() {

    if (tournamentScreen) {
        return;
    }


    tournamentScreen =
        document.createElement("div");

    tournamentScreen.id =
        "tournament-screen";

    tournamentScreen.className =
        "tournament-screen";


    tournamentScreen.innerHTML = `

        <div class="tournament-container">

            <header class="tournament-header">

    <div>

        <h1 class="tournament-title">
            Draw Randomizer
        </h1>

        <div
            id="tournament-display-name"
            class="tournament-name"
        ></div>

    </div>

    <button
        id="return-to-jar-button"
        class="jar-control-button"
        type="button"
    >
        Back to Jar
    </button>

</header>


            <section class="tournament-stats">

                <div class="tournament-stat">

                    <span
                        id="tournament-total-count"
                        class="tournament-stat-value"
                    >
                        0
                    </span>

                    <span class="tournament-stat-label">
                        Participants
                    </span>

                </div>


                <div class="tournament-stat">

                    <span
                        id="tournament-eligible-count"
                        class="tournament-stat-value"
                    >
                        0
                    </span>

                    <span class="tournament-stat-label">
                        Eligible for Draw
                    </span>

                </div>

            </section>


            <section class="tournament-panel">

                <div class="tournament-panel-header">

                    <h2>
                        Participants
                    </h2>

                    <span>
                        Manage tournament participants
                    </span>

                </div>


                <div
                    id="tournament-participant-list"
                    class="tournament-participant-list"
                ></div>

            </section>

        </div>

    `;


    document.body.appendChild(
        tournamentScreen
    );

    const returnToJarButton =
    tournamentScreen.querySelector(
        "#return-to-jar-button"
    );

if (returnToJarButton) {

    returnToJarButton.addEventListener(
        "click",
        showJarScreen
    );

}

}

// ==========================================
// RENDER TOURNAMENT PARTICIPANTS
// ==========================================

function renderTournamentParticipants() {

    const list =
        document.getElementById(
            "tournament-participant-list"
        );


    const totalCount =
        document.getElementById(
            "tournament-total-count"
        );


    const eligibleCount =
        document.getElementById(
            "tournament-eligible-count"
        );


    const displayName =
        document.getElementById(
            "tournament-display-name"
        );


    if (
        !list ||
        !totalCount ||
        !eligibleCount ||
        !displayName
    ) {
        return;
    }


    displayName.textContent =
        tournament.name;


    const participants =
        tournament.participants;


    const eligiblePlayers =
        participants.filter(
            participant =>
                participant.status === "active"
        );


    totalCount.textContent =
        participants.length;


    eligibleCount.textContent =
        eligiblePlayers.length;


    list.innerHTML = "";


    if (participants.length === 0) {

        const empty =
            document.createElement("div");

        empty.className =
            "tournament-empty";

        empty.textContent =
            "No participants.";

        list.appendChild(empty);

        return;
    }


    participants.forEach(
        (participant, index) => {

            const row =
                document.createElement("div");

            row.className =
                "tournament-participant-row";


            const number =
                document.createElement("span");

            number.className =
                "tournament-participant-number";

            number.textContent =
                String(index + 1)
                    .padStart(2, "0");


            const name =
                document.createElement("span");

            name.className =
                "tournament-participant-name";

            name.textContent =
                participant.name;


            const status =
                document.createElement("span");

            status.className =
                `tournament-status ${participant.status}`;

            status.textContent =
                participant.status.toUpperCase();


            const action =
                document.createElement("button");

            action.type = "button";

            action.className =
                "tournament-action";


            if (
                participant.status === "active"
            ) {

                action.textContent =
                    "Disqualify";

               action.addEventListener(
    "click",
    () => {
        disqualifyParticipant(
            participant.id
        );
    }
);

            } else {

                action.textContent =
                    "Unavailable";

                action.disabled = true;

            }


            row.appendChild(number);
            row.appendChild(name);
            row.appendChild(status);
            row.appendChild(action);

            list.appendChild(row);

        }
    );

}


// ==========================================
// DISQUALIFY PARTICIPANT
// ==========================================

function disqualifyParticipant(id) {

    const participant =
        tournament.participants.find(
            participant =>
                participant.id === id
        );

    if (!participant) {
        return;
    }

    if (
        participant.status !== "active"
    ) {
        return;
    }

    showConfirmation(
        `Disqualify "${participant.name}" from the tournament?`,
        () => {

            participant.status =
                "disqualified";

            renderTournamentParticipants();

        },
        "Disqualify Participant"
    );
}

function createDrawParticles() {
    const container =
        document.getElementById("draw-particles");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    const particleColors = [
        "rgba(255, 255, 255, 0.95)",
        "rgba(110, 190, 255, 0.95)",
        "rgba(255, 215, 120, 0.95)"
    ];

    for (let i = 0; i < 40; i++) {
        const particle =
            document.createElement("span");

        particle.className = "draw-particle";

       const angle =
    (Math.PI * 2 * i) / 40 +
            (Math.random() - 0.5) * 0.5;

       const distance =
    12 + Math.random() * 38;

        const x =
            Math.cos(angle) * distance;

        const y =
    Math.sin(angle) * distance - 18;

        const size =
    2.5 + Math.random() * 4;

        const delay =
            Math.random() * 0.2;

        const color =
            particleColors[
                Math.floor(
                    Math.random() *
                    particleColors.length
                )
            ];

        particle.style.setProperty(
            "--particle-x",
            `${x}px`
        );

        particle.style.setProperty(
            "--particle-y",
            `${y}px`
        );

        particle.style.setProperty(
            "--particle-size",
            `${size}px`
        );

        particle.style.setProperty(
            "--particle-delay",
            `${delay}s`
        );

        particle.style.setProperty(
            "--particle-color",
            color
        );

        container.appendChild(particle);
    }
}

// ==========================================
// JAR DRAW SCREEN
// ==========================================

let jarScreen = null;
let jarDrawing = false;
let drawState = "idle";
let currentDrawParticipant = null;
let resultReady = false;

let lastJarInteraction = 0;

const DOUBLE_TAP_WINDOW = 650;


// ==========================================
// CREATE JAR SCREEN
// ==========================================

function createJarScreen() {

    if (jarScreen) {
        return;
    }

    jarScreen = document.createElement("div");

    jarScreen.id = "jar-screen";
    jarScreen.className = "jar-screen";

    jarScreen.innerHTML = `

    <div class="jar-container">

        <header class="jar-header">

            <h1 class="jar-title">
                DRAW RANDOMIZER
            </h1>


            <div class="jar-top-controls">

                <button
                    id="jar-history-button"
                    class="jar-control-button"
                    type="button"
                >
                    History
                </button>

                <button
                    id="jar-participants-button"
                    class="jar-control-button"
                    type="button"
                >
                    Participants
                </button>

            </div>

        </header>


        <div
            id="jar-tournament-name"
            class="jar-tournament-name"
        ></div>

        <div
    id="jar-round-indicator"
    class="jar-round-indicator"
>
    ROUND 1
</div>

       <main class="jar-stage">

    <div id="draw-jar" class="jar">
    <img src="assets/fortune-cylinder.png" class="fortune-cylinder" alt="">

    <div
        id="draw-slip"
        class="draw-slip"
        aria-hidden="true"
    >
        <div class="draw-slip-inner">
            <img src="assets/dragon-slip-head.png" alt="">
            <img src="assets/dragon-slip-divider.png" alt="">
            <img src="assets/dragon-slip-wood.png" alt="">
        </div>
    </div>

    <div
        id="draw-particles"
        class="draw-particles"
        aria-hidden="true"
    ></div>

    <div id="jar-draw-overlay" class="jar-draw-overlay">

    <span
        class="jar-draw-arrow"
        aria-hidden="true"
    >
        ↑
    </span>

    <span
        id="jar-instruction-desktop"
        class="jar-instruction-desktop"
    >
        DOUBLE CLICK
    </span>

    <span
        id="jar-instruction-mobile"
        class="jar-instruction-mobile"
    >
        DOUBLE TAP
    </span>

</div>
</div>

</main>

<footer class="jar-footer">

    <button
        id="jar-help-button"
        class="jar-control-button"
        type="button"
    >
        HELP
    </button>

    <span class="jar-version">
        v1.0.0
    </span>

</footer>

<div
    id="round-transition"
    class="round-transition hidden"
>
    <div class="round-transition-content">
        <div
            id="round-transition-title"
            class="round-transition-title"
        >
            ROUND 2
        </div>

        <div class="round-transition-subtitle">
            NEW ROUND
        </div>
    </div>
</div>

       <div
    id="result-overlay"
    class="result-overlay hidden"
>

    <div
        id="result-slip"
        class="result-slip"
    >

        <div class="result-slip-column">

            <img
                src="assets/dragon-slip-head.png"
                class="result-slip-head"
                alt=""
            >

            <img
                src="assets/dragon-slip-divider.png"
                class="result-slip-divider"
                alt=""
            >

            <img
                src="assets/dragon-slip-wood.png"
                class="result-slip-wood"
                alt=""
            >

        </div>


        <img
            src="assets/dragon-slip-nameplate.png"
            class="result-slip-nameplate"
            alt=""
        >


        <div
            id="result-player-name"
            class="result-player-name"
        >
                  </div>

    </div>

    <div
    id="result-close-instruction"
    class="result-close-instruction"
>
    CLICK ANYWHERE TO CONTINUE
</div>
</div>

<div
    id="history-panel"
    class="history-panel hidden"
>
    <div class="history-panel-content">

        <header class="history-panel-header">
            <h2>HISTORY</h2>

            <button
                id="history-close-button"
                class="jar-control-button"
                type="button"
            >
                Back
            </button>
        </header>

        <div
            id="history-list"
            class="history-list"
        ></div>

        <footer class="history-panel-footer">

    <button
        id="history-reset-button"
        class="history-reset-button"
        type="button"
    >
        RESET TOURNAMENT
    </button>

</footer>

    </div>
</div>
<div
    id="confirmation-modal"
    class="confirmation-modal hidden"
>
    <div class="confirmation-modal-box">

        <div
            id="confirmation-modal-title"
            class="confirmation-modal-title"
        >
            Confirm Action
        </div>

        <div
            id="confirmation-modal-message"
            class="confirmation-modal-message"
        ></div>

        <div class="confirmation-modal-actions">

            <button
                id="confirmation-cancel-button"
                class="confirmation-button confirmation-cancel"
                type="button"
            >
                CANCEL
            </button>

            <button
                id="confirmation-confirm-button"
                class="confirmation-button confirmation-confirm"
                type="button"
            >
                CONFIRM
            </button>

        </div>

    </div>
</div>
`;

  document.body.appendChild(jarScreen);

const confirmationModal =
    document.getElementById("confirmation-modal");

if (confirmationModal) {
    document.body.appendChild(confirmationModal);
}

createDrawParticles();
setupJarInteraction();

updateJarScreen();

setupConfirmationModal();

}

function setupConfirmationModal() {

    const confirmationCancelButton =
        document.getElementById(
            "confirmation-cancel-button"
        );

    if (confirmationCancelButton) {
        confirmationCancelButton.onclick =
            hideConfirmation;
    }

    const confirmationConfirmButton =
        document.getElementById(
            "confirmation-confirm-button"
        );

    if (confirmationConfirmButton) {

        confirmationConfirmButton.onclick =
            () => {

                if (!confirmationCallback) {
                    return;
                }

                const callback =
                    confirmationCallback;

                hideConfirmation();

                callback();

            };
    }
}

// ==========================================
// SET UP JAR INTERACTION
// ==========================================

function setupJarInteraction() {

    const jar =
        document.getElementById("draw-jar");

    if (!jar) {
        return;
    }

    jar.addEventListener(
        "pointerup",
        handleJarInteraction
    );


    const participantsButton =
        document.getElementById(
            "jar-participants-button"
        );

    if (participantsButton) {

        participantsButton.addEventListener(
            "click",
            showParticipantManagement
        );

    }


    const historyButton =
    document.getElementById(
        "jar-history-button"
    );

if (historyButton) {
    historyButton.addEventListener(
        "click",
        showHistoryPanel
    );
}

const historyCloseButton =
    document.getElementById(
        "history-close-button"
    );

if (historyCloseButton) {
    historyCloseButton.addEventListener(
        "click",
        hideHistoryPanel
    );
}

const historyResetButton =
    document.getElementById(
        "history-reset-button"
    );

if (historyResetButton) {
    historyResetButton.addEventListener(
        "click",
        resetTournament
    );
}

    const drawSlip =
    document.getElementById(
        "draw-slip"
    );

if (drawSlip) {
    drawSlip.addEventListener(
        "pointerup",
        handleDrawSlipClick
    );
}
const resultOverlay =
    document.getElementById(
        "result-overlay"
    );

if (resultOverlay) {
    resultOverlay.addEventListener(
        "pointerup",
        handleResultClose
    );
}

const jarHelpButton =
    document.getElementById(
        "jar-help-button"
    );

    if (jarHelpButton) {
    jarHelpButton.addEventListener(
        "click",
        () => {

            const helpModal =
                document.getElementById(
                    "help-modal"
                );

            if (helpModal) {
                helpModal.classList.remove(
                    "hidden"
                );
            }

        }
    );
}

}

// ==========================================
// HISTORY PANEL
// ==========================================

function showHistoryPanel() {

    const historyPanel =
        document.getElementById(
            "history-panel"
        );

    if (!historyPanel) {
        return;
    }

    renderHistory();

    historyPanel.classList.remove(
        "hidden"
    );

}

function hideHistoryPanel() {

    const historyPanel =
        document.getElementById(
            "history-panel"
        );

    if (!historyPanel) {
        return;
    }

    historyPanel.classList.add(
        "hidden"
    );

}

function renderHistory() {

    const historyList =
        document.getElementById(
            "history-list"
        );

    if (!historyList) {
        return;
    }

    historyList.innerHTML = "";

    if (tournament.draws.length === 0) {

        historyList.innerHTML = `
            <div class="history-empty">
                No draws yet.
            </div>
        `;

        return;
    }


    const rounds = {};

    tournament.draws.forEach(
        draw => {

            const round =
                draw.round || 1;

            if (!rounds[round]) {
                rounds[round] = [];
            }

            rounds[round].push(draw);
        }
    );


    Object.keys(rounds)
        .sort(
            (a, b) =>
                Number(a) - Number(b)
        )
        .forEach(
            roundNumber => {

                const roundSection =
                    document.createElement("section");

                roundSection.className =
                    "history-round";


                const roundHeader =
                    document.createElement("div");

                roundHeader.className =
                    "history-round-header";

                roundHeader.textContent =
                    `ROUND ${roundNumber}`;


                roundSection.appendChild(
                    roundHeader
                );


                rounds[roundNumber].forEach(
                    (draw, index) => {

                        const row =
                            document.createElement(
                                "div"
                            );

                        row.className =
                            "history-row";


                        row.innerHTML = `
                            <span class="history-number">
                                ${String(index + 1).padStart(2, "0")}
                            </span>

                            <span class="history-player">
                                ${draw.participantName}
                            </span>
                        `;


                        roundSection.appendChild(
                            row
                        );
                    }
                );


                historyList.appendChild(
                    roundSection
                );
            }
        );
}

// ==========================================
// CONFIRMATION MODAL
// ==========================================

let confirmationCallback = null;

function showConfirmation(
    message,
    callback,
    title = "Confirm Action"
) {

    const modal =
        document.getElementById(
            "confirmation-modal"
        );

    const modalTitle =
        document.getElementById(
            "confirmation-modal-title"
        );

    const modalMessage =
        document.getElementById(
            "confirmation-modal-message"
        );

    if (!modal || !modalTitle || !modalMessage) {
        return;
    }

    modalTitle.textContent = title;
    modalMessage.textContent = message;

    confirmationCallback = callback;

    modal.classList.remove("hidden");
}

function hideConfirmation() {

    const modal =
        document.getElementById(
            "confirmation-modal"
        );

    if (!modal) {
        return;
    }

    modal.classList.add("hidden");

    confirmationCallback = null;
}

function resetTournament() {

    showConfirmation(
        "Reset this tournament? All draw history and participant progress will be cleared.",
        () => {

            tournament.draws = [];

            currentRound = 1;

            tournament.participants.forEach(
                participant => {
                    participant.status = "active";
                }
            );

            hideHistoryPanel();

            updateJarScreen();

        },
        "Reset Tournament"
    );

}

function handleDrawSlipClick(event) {
    event.stopPropagation();

    if (drawState !== "slip-ready") {
        return;
    }

    drawState = "pulling";

    const drawSlip =
        document.getElementById("draw-slip");

    const cylinder =
    document.querySelector(".fortune-cylinder");

const overlay =
    document.getElementById(
        "jar-draw-overlay"
    );

if (!drawSlip || !cylinder) {
    return;
}

if (overlay) {
    overlay.classList.add("hidden");
}

    drawSlip.classList.remove("ready");
    drawSlip.classList.add("pulling");

    cylinder.style.visibility = "hidden";

        setTimeout(() => {
  
    showCenterSlip();

}, 650);
}

function handleResultClose(event) {

    if (!resultReady) {
        return;
    }

    event.stopPropagation();

    const resultOverlay =
        document.getElementById(
            "result-overlay"
        );

    const resultSlip =
        document.getElementById(
            "result-slip"
        );

    const resultPlayerName =
        document.getElementById(
            "result-player-name"
        );

    const drawSlip =
        document.getElementById(
            "draw-slip"
        );

    const cylinder =
        document.querySelector(
            ".fortune-cylinder"
        );

    const overlay =
        document.getElementById(
            "jar-draw-overlay"
        );

    if (!currentDrawParticipant) {
        return;
    }
 

    tournament.draws.push({
    drawNumber:
        tournament.draws.length + 1,

    round:
        currentRound,

    participantId:
        currentDrawParticipant.id,

    participantName:
        currentDrawParticipant.name,

    timestamp:
        new Date().toISOString()
});

    currentDrawParticipant.status =
        "drawn";

        const remainingPlayers =
    tournament.participants.filter(
        participant =>
            participant.status === "active"
    );

if (remainingPlayers.length === 0) {
    currentRound++;

    tournament.participants.forEach(
        participant => {
            if (participant.status === "drawn") {
                participant.status = "active";
            }
        }
    );

    updateRoundIndicator();

    showRoundTransition();

    }

    if (resultOverlay) {
        resultOverlay.classList.add("hidden");
    }

    if (resultSlip) {
        resultSlip.classList.remove(
            "center-drop",
            "opening"
        );
    }

    if (resultPlayerName) {
        resultPlayerName.classList.remove(
            "visible"
        );

        resultPlayerName.textContent = "";
    }

    const resultCloseInstruction =
    document.getElementById(
        "result-close-instruction"
    );

if (resultCloseInstruction) {
    resultCloseInstruction.classList.remove(
        "visible"
    );
}

    if (drawSlip) {
        drawSlip.classList.remove(
            "emerging",
            "ready",
            "pulling"
        );

        drawSlip.style.opacity = "";
        drawSlip.style.transform = "";
    }

    if (cylinder) {
        cylinder.classList.remove(
            "drawing"
        );

        cylinder.style.visibility =
            "visible";
    }

    const desktopInstruction =
        document.getElementById(
            "jar-instruction-desktop"
        );

    const mobileInstruction =
        document.getElementById(
            "jar-instruction-mobile"
        );

    if (desktopInstruction) {
        desktopInstruction.textContent =
            "DOUBLE CLICK";
    }

    if (mobileInstruction) {
        mobileInstruction.textContent =
            "DOUBLE TAP";
    }

    if (overlay) {
        overlay.classList.remove(
            "hidden"
        );
    }

    resultReady = false;
    currentDrawParticipant = null;

    drawState = "idle";
    jarDrawing = false;

    lastJarInteraction = 0;
  
}

function showCenterSlip() {

    const resultOverlay =
        document.getElementById("result-overlay");

    const resultSlip =
        document.getElementById("result-slip");

    if (!resultOverlay || !resultSlip) {
        return;
    }

    resultOverlay.classList.remove("hidden");

    resultSlip.classList.remove(
        "center-drop",
        "opening"
    );

    void resultSlip.offsetWidth;

        resultSlip.classList.add("center-drop");

        setTimeout(() => {

    resultSlip.classList.add("opening");

          setTimeout(() => {

        const playerName =
            document.getElementById(
                "result-player-name"
            );

        if (!playerName || !currentDrawParticipant) {
            return;
        }

       playerName.textContent =
    currentDrawParticipant.name;

playerName.classList.add("visible");

resultReady = true;

const resultCloseInstruction =
    document.getElementById(
        "result-close-instruction"
    );

if (resultCloseInstruction) {
    resultCloseInstruction.classList.add(
        "visible"
    );
}

    }, 200);

}, 750);
}

// ==========================================
// HANDLE DOUBLE TAP / CLICK
// ==========================================

function handleJarInteraction(event) {

    if (jarDrawing) {
        return;
    }

    const now =
        Date.now();

    if (
        now - lastJarInteraction <=
        DOUBLE_TAP_WINDOW
    ) {

        lastJarInteraction = 0;

        startJarDraw();

        return;
    }


    lastJarInteraction = now;

}


// ==========================================
// START DRAW
// ==========================================

function startJarDraw() {
    if (jarDrawing || drawState !== "idle") {
        return;
    }

    const eligiblePlayers =
        tournament.participants.filter(
            participant =>
                participant.status === "active"
        );

    if (eligiblePlayers.length === 0) {
        return;
    }

    jarDrawing = true;
    drawState = "shaking";

    const overlay =
        document.getElementById(
            "jar-draw-overlay"
        );

    if (overlay) {
        overlay.classList.add("hidden");
    }

    const cylinder =
        document.querySelector(
            ".fortune-cylinder"
        );

    const drawSlip =
        document.getElementById(
            "draw-slip"
        );

    const particles =
        document.getElementById(
            "draw-particles"
        );

    if (!cylinder || !drawSlip) {
        jarDrawing = false;
        drawState = "idle";
        return;
    }

    const randomIndex =
        Math.floor(
            Math.random() *
            eligiblePlayers.length
        );

    currentDrawParticipant =
        eligiblePlayers[randomIndex];

        /* Reset slip */

    drawSlip.classList.remove(
        "emerging",
        "ready"
    );

    /* Reset particles */

    if (particles) {
        particles.classList.remove("active");
    }

    /* Force animation restart */

    cylinder.classList.remove("drawing");

    void cylinder.offsetWidth;

    /* Start both animations together */

    cylinder.classList.add("drawing");

    drawSlip.classList.add("emerging");

    if (particles) {
        particles.classList.add("active");
    }

    /* Cylinder shake duration = 900ms */

setTimeout(() => {

    cylinder.classList.remove("drawing");

    drawSlip.classList.remove(
        "emerging"
    );

    drawSlip.classList.add(
        "ready"
    );

    drawState = "slip-ready";

    if (particles) {
        particles.classList.remove("active");
    }

    const desktopInstruction =
        document.getElementById(
            "jar-instruction-desktop"
        );

    const mobileInstruction =
        document.getElementById(
            "jar-instruction-mobile"
        );

    if (desktopInstruction) {
        desktopInstruction.textContent =
            "CLICK THE SLIP";
    }

    if (mobileInstruction) {
        mobileInstruction.textContent =
            "TAP THE SLIP";
    }

    if (overlay) {
        overlay.classList.remove("hidden");
    }
    
}, 900);
}

// ==========================================
// UPDATE JAR SCREEN
// ==========================================

function updateJarScreen() {

    const tournamentName =
        document.getElementById(
            "jar-tournament-name"
        );

    if (tournamentName) {

        tournamentName.textContent =
            tournament.name;

    }

    updateRoundIndicator();
}

function updateRoundIndicator() {

    const roundIndicator =
        document.getElementById(
            "jar-round-indicator"
        );

    if (!roundIndicator) {
        return;
    }

    roundIndicator.textContent =
        `ROUND ${currentRound}`;
}


function showRoundTransition() {

    const transition =
        document.getElementById(
            "round-transition"
        );

    const title =
        document.getElementById(
            "round-transition-title"
        );

    if (!transition || !title) {
        return;
    }

    title.textContent =
        `ROUND ${currentRound}`;

    transition.classList.remove(
        "hidden",
        "fade-out"
    );

    setTimeout(() => {

        transition.classList.add(
            "fade-out"
        );

        setTimeout(() => {

            transition.classList.add(
                "hidden"
            );

        }, 300);

    }, 1000);
}

// ==========================================
// SHOW PARTICIPANT MANAGEMENT
// ==========================================

function showParticipantManagement() {

    if (!tournamentScreen) {
        createTournamentScreen();
    }

    renderTournamentParticipants();

    tournamentScreen.style.display =
        "flex";

    jarScreen.style.display =
        "none";

}


// ==========================================
// RETURN TO JAR
// ==========================================

function showJarScreen() {

    if (!jarScreen) {
        createJarScreen();
    }

    updateJarScreen();

    jarScreen.style.display =
        "flex";

    if (tournamentScreen) {

        tournamentScreen.style.display =
            "none";

    }

}

// ==========================================
// START TOURNAMENT
// ==========================================

startTournamentButton.addEventListener(
    "click",
    () => {

        tournament.name =
            tournamentNameInput.value.trim();

        if (!tournament.name) {

            tournament.name =
                "Untitled Tournament";

        }


        if (
            tournament.participants.length < 2
        ) {
            return;
        }


                createJarScreen();


        if (tournamentScreen) {

            tournamentScreen.style.display =
                "none";

        }


        jarScreen.style.display =
            "flex";


        updateJarScreen();

    }
);

// ==========================================
// INITIAL RENDER
// ==========================================

renderParticipants();

setupHelpModal();
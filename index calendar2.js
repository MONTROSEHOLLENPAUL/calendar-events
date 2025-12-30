//my variables DOM
const btns = document.querySelectorAll(".button");
const todo = document.querySelector(".todo-add-event");
const closeEvent = document.querySelector(".close-event");
const selectedDay = document.querySelector(".event-day");
const selectedDate = document.querySelector(".event-date");
const eventCont = document.querySelector(".events");
const addEventWrapper = document.querySelector(".add-event-wrapper ");
const addEventbtn = document.querySelector(".add-event");
const nameOfTheEvent = document.querySelector(".event-name");
const timeFrom = document.querySelector(".event-time-from");
const timeTo = document.querySelector(".event-time-to");
const btnSubmitEv = document.querySelector(".add-event-btn");

//variables
   let activeday;
   const eventArr = [];
   //console.log(eventArr)
   getEvents();
   /*eventArr = [
  {
    day: 15,
    mths: 6,
    years: 2025,
    events: [
      {
        title: "Event 1 lorem ipsun dolar sit genfa tersd dsad ",
        time: "10:00 AM",
      },
      {
        title: "Event 2",
        time: "11:00 AM",
      },
    ],
  },
];
    /*--------------------------------------------------*/
      // getting new date, year and month
      let DATE = new Date();
      let mths = DATE.getMonth();
      let years = DATE.getFullYear();

      // storing full name of all months in array
      const MONTHS = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
    /*--------------------------------------------------*/
    setInterval(() => {
    let date = new Date();
    let hrs = date.getHours();
    let minutes = date.getMinutes();
    let secondes = date.getSeconds();
    let format = "AM";
    format = hrs >= 12 ? "PM" : "AM";
    hrs = hrs == 0 ? 12 : hrs;
    hrs = hrs > 12 ? hrs - 12 : hrs;
    hrs = hrs < 10 ? "0" + hrs : hrs;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    secondes = secondes < 10 ? "0" + secondes : secondes;
    document.querySelector(".time").innerText = `
    ${hrs} : ${minutes} : ${secondes} ${format}
    `;
    document.querySelector(".date p").innerText = date.toDateString();
  }, 1000);
      /*-------------------------------------------------*/
      calendar();
      function calendar() {
        document.querySelector(
          ".monthOftheYear"
        ).innerText = ` ${MONTHS[mths]} ${years}`;
        /*-----------------------------------------------*/
        let firstDay = new Date(years, mths, 1).getDay(); // getting first day of month
        //console.log(firstDay)//
        let lastDate = new Date(years, mths + 1, 0).getDate(); // getting last date of month
        //console.log(lastDate)//
        let lastDay = new Date(years, mths, lastDate).getDay(); // getting last day of month
        //console.log(lastDay)//
        let lastDateofMonth = new Date(years, mths, 0).getDate(); // getting last date of previous month
        //console.log(lastDateofMonth)//
        /*-----------------------------------------------*/
        let days = "";
        for (let i = firstDay; i > 0; i--) {
          days += `<div class="empty">${lastDateofMonth - i + 1}</div>`;
        }
        for (let j = 1; j <= lastDate; j++) {
          //check if event is present on that day
          let event = false;
          eventArr.forEach((eventObj) => {
            if (
              eventObj.day === j &&
              eventObj.mths === mths + 1 &&
              eventObj.years === years
            ) {
              event = true;
            }
          });
          /*------------*/
          if (j === DATE.getDate() &&
            mths === new Date().getMonth() &&
            years === new Date().getFullYear()) {
            activeday = j;
            //console.log(activeday);
            ActivedDay(j)
            update(j)
            if (event) {
              days += `<div class="dayoftheevent">${j}</div>`;
              if(event = DATE.getDate()){
                alert("you have an event today")
                //ring()
                setTimeout(ring,3000)
              }
            }
            else{
              days += `<div class="today">${j}</div>`;
            }
            
          } else {
            if (event) {
              days += `<div class="dayoftheevent">${j}</div>`;
            }else{
              days += `<div class="monthActive">${j}</div>`;
            }

          }
        }
        for (let x = lastDay; x < 6; x++) {
          days += `<div class="empty">${x - lastDay + 1}</div>`;
        }
        document.querySelector(".days").innerHTML = days;
        addListener()
      }
      /*-----------------------------------------------------*/
      btns.forEach((button) => {
        button.addEventListener("click", () => {
          mths = button.id === "left" ? mths - 1 : mths + 1;
          //console.log(mths);
          if (mths < 0 || mths > 11) {
            //console.log("ca depasse");
            // creating a new date of year & month and pass it as date value
            DATE = new Date(years, mths, new Date().getDate());
            // updating year with new date year
            years = DATE.getFullYear();
            // updating month with new date month
            mths = DATE.getMonth();
          } else {
            //console.log("ca marche")
            DATE = new Date();
          }
          calendar(); // calling Calendar function
        });
      });
      /*------------------------------------------------*/
      document.querySelector(".days").addEventListener("click", (e) => {
        //e.stopPropagation();
        todo.classList.toggle("display");
        const clickOn = e.target.textContent;
        ActivedDay(clickOn);
      });
      /*---------------------------------------------*/
      //function get active day day name and date and update eventday eventdate
      function ActivedDay(date) {
        const day = new Date(years, mths, date);
        const dayOfName = day.toString().split(" ")[0];
        selectedDay.innerHTML = dayOfName;
        selectedDate.innerHTML = `${date}  ${MONTHS[mths]} ${years}`;
      }
      /*----------------------------------------------*/
      //function to add active on day
      function addListener(){
        const DAYS = document.querySelectorAll(".days")
        DAYS.forEach((day) => {
          day.addEventListener("click", (e) => {
            ActivedDay(e.target.innerHTML);
            update(Number(e.target.innerHTML));
            activeday = Number(e.target.innerHTML);
            DAYS.forEach((day) => {
              day.classList.remove("active");
            });
            //if clicked prev-date or next-date switch to that month
          })
        })
      }
      /*---------------------------------------------*/
      //function update events when a day is active
      function update(date){
        let events = "";
        eventArr.forEach((event) => {
    if (
      date === event.day &&
      mths + 1 === event.mths &&
      years === event.years
    ) {
      event.events.forEach((event) => {
        events += `<div class="event">
            <div class="title">
              <!--<i class="fas fa-circle"></i>-->
              <span>&#128280;</span>
              <h3 class="event-title">${event.title}</h3>
            </div>
            <div class="event-time">
              <span class="event-time">${event.time}</span>
            </div>
        </div>`;
      });
    }
  });
      /*------------------------------------------*/
      if (events === "") {
    events = `<div class="no-event">
            <h3>No Events</h3>
        </div>`;
  }
  eventCont.innerHTML = events;
  save();
        }
        /*---------------------------------------------*/
        //function to save events in local storage
        function save(){
            localStorage.setItem("events", JSON.stringify(eventArr));
          }

          //function to get events from local storage
function getEvents() {
  //check if events are already saved in local storage then return event else nothing
  if (localStorage.getItem("events") === null) {
    return;
  }
  eventArr.push(...JSON.parse(localStorage.getItem("events")));
}

//function to delete event when clicked on event
eventCont.addEventListener("click", (e) => {
  if (e.target.classList.contains("event")) {
    if (confirm("Are you sure you want to delete this event?")) {
      const eventTitle = e.target.children[0].children[1].innerHTML;
      eventArr.forEach((event) => {
        if (
          event.day === activeday &&
          event.mths === mths + 1 &&
          event.years === years
        ) {
          event.events.forEach((item, index) => {
            if (item.title === eventTitle) {
              event.events.splice(index, 1);
            }
          });
          //if no events left in a day then remove that day from eventsArr
          if (event.events.length === 0) {
            eventArr.splice(eventArr.indexOf(event), 1);
            //remove event class from day
            const activeDayEl = document.querySelector(".days");
            if (activeDayEl.classList.contains("event")) {
              activeDayEl.classList.remove("event");
            }
          }
        }
      });
      update(activeday);
    }
  }
})
      /*--------------------------------------------*/
      //processing of issues on the event
      nameOfTheEvent.addEventListener("input", () => {
        nameOfTheEvent.value = nameOfTheEvent.value.slice(0, 60);
      });

      timeFrom.addEventListener("input", (e) => {
        timeFrom.value = timeFrom.value.replace(/[^0-9:]/g, "");
        if (timeFrom.value.length === 2) {
          timeFrom.value += ":";
        } else if (timeFrom.value.length > 5) {
          timeFrom.value = timeFrom.value.slice(0, 5);
        }
      });

      timeTo.addEventListener("input", (e) => {
        timeTo.value = timeTo.value.replace(/[^0-9:]/g, "");
        if (timeTo.value.length === 2) {
          timeTo.value += ":";
        } else if (timeTo.value.length > 5) {
          timeTo.value = timeTo.value.slice(0, 5);
        }
      });

      btnSubmitEv.addEventListener("click", () => {
        const nameEvent = nameOfTheEvent.value;
        const timeStarted = timeFrom.value;
        const timeFinished = timeTo.value;
        if (nameEvent === "" || timeStarted === "" || timeFinished === "") {
          alert("Please fill all the fields");
          //return;
        }
        //check if time  hour > 23 || minutes > 59
        const timeFromArr = timeStarted.split(":");
        const timeToArr = timeFinished.split(":");
        if (
          timeFromArr.length !== 2 ||
          timeToArr.length !== 2 ||
          timeFromArr[0] > 23 ||
          timeFromArr[1] > 59 ||
          timeToArr[0] > 23 ||
          timeToArr[1] > 59
        ) {
          alert("time invalid");
        }

        const TIMEFROM = convertTime(timeStarted);
        const TIMETO = convertTime(timeFinished);
        //console.log(TIMEFROM, TIMETO);

        //check if event is already added
        let eventExist = false;
        eventArr.forEach((event) => {
          if (
            event.day === activeday &&
            event.mths === mths + 1 &&
            event.years === years
          ) {
            event.events.forEach((event) => {
              if (event.title === nameEvent) {
                eventExist = true;
              }
            });
          }
        })

        if (eventExist) {
          alert("Event already added");
          //return;
        }

        const newEvent = {
          title: nameEvent,
          time: TIMEFROM + " - " + TIMETO,
        };
        //console.log(newEvent);
        //console.log(activeday);

        let eventAdded = false;
  if (eventArr.length > 0) {
    eventArr.forEach((item) => {
      if (
        item.day === activeday &&
        item.mths === mths + 1 &&
        item.years === years
      ) {
        item.events.push(newEvent);
        eventAdded = true;
      }
    });
  }
   if(!eventAdded) {
    eventArr.push({
      day: activeday,
      mths: mths + 1,
      years: years,
      events: [newEvent],
    });
  }
  //console.log(eventArr);
  addEventWrapper.classList.remove("active");
  nameOfTheEvent.value = "";
  timeFrom.value = "";
  timeTo.value = "";
  update(activeday);
  //select active day and add event class if not added
  /*const activeDayEl = document.querySelector(".day");
  if (!activeDayEl.classList.contains("event")) {
    activeDayEl.classList.add("event");
  }*/

      });
      /*----------------------------------------------*/
      function convertTime(time) {
        //convert time to 24 hour format
        let timeArr = time.split(":");
        let timeHour = timeArr[0];
        let timeMin = timeArr[1];
        let timeFormat = timeHour >= 12 ? "PM" : "AM";
        timeHour = timeHour % 12 || 12;
        time = timeHour + ":" + timeMin + " " + timeFormat;
        return time;
      }
      /*------------------------------------------------*/
      function ring() {
        const audio = new Audio();
        audio.src = "./alarmSound/alarm events.mp3";
        audio.play();
      }
      /*-----------------------------------------------*/
      closeEvent.addEventListener("click", () => {
        addEventWrapper.classList.remove("active");
        nameOfTheEvent.value = "";
        timeFrom.value = "";
        timeTo.value = "";
      });
      /*------------------------------------------*/
      addEventbtn.addEventListener("click", () => {
        addEventWrapper.classList.toggle("active");
      });
      /*-----------------------------------------------*/
      document.addEventListener("click", (e) => {
        if (e.target !== addEventbtn && !addEventWrapper.contains(e.target)) {
          addEventWrapper.classList.remove("active");
        }
      });
      /*----------------------------------------------*/
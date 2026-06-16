const $container = document.querySelector("#trips-list");
const $addTrips = document.getElementById("add-trips");
const $dialog = document.querySelector("dialog");
const $searchForm = document.querySelector("#search-form");
const $departureInput = document.querySelector("#inpDep");
const $arrivalInput = document.querySelector("#inpArv");
const $del = document.querySelectorAll("#supp");
const $moreTrips = document.querySelector("#more-trips");
const $createTrip = document.querySelector("#trips-form");
const $createDep = document.querySelector("#createDep");
const $createArv = document.querySelector("#createArv");
const $createHrs = document.querySelector("#createHrs");
const $createMns = document.querySelector("#createMns");
const $createPrice = document.querySelector("#createPrice");
const url = "http://10.69.4.8:3000/v1/trips";

$searchForm.addEventListener("submit", async (e) => {
	$container.innerHTML = "";
	e.preventDefault();
	const response = await fetch(
		url +
			"?departure=" +
			$departureInput.value +
			"&&arrival=" +
			$arrivalInput.value,
		{
			method: "GET",
			headers: {
				Authorization: "Bearer 123",
			},
		},
	);
	const result = await response.json();
	for (let i = 0; i < result.length; i++) {
		createCard(result[i]);
		console.log(result);
	}
});

async function createCard(elem) {
	$del.forEach((element) => element.remove());
	const div1 = document.createElement("div");
	div1.classList.add("trips-card");
	div1.innerHTML = `<img class="trips-card-img" src="${elem.cover}" alt="${elem.arrival}" />
						<div class="trips-card-content">
							<div class="trips-card-route">
								<div class="trips-card-routing">
									<svg
										width="17"
										height="60"
										viewBox="0 0 17 60"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M16.3635 8.18182C16.3635 11.7545 14.0999 14.7818 10.909 15.9L10.909 44.1C14.0999 45.2182 16.3635 48.2455 16.3635 51.8182C16.3635 53.9881 15.5015 56.0692 13.9671 57.6036C12.4327 59.138 10.3517 60 8.18171 60C6.01175 60 3.93068 59.138 2.39629 57.6036C0.861898 56.0692 -0.000110626 53.9881 -0.000110626 51.8182C-0.000110626 48.2455 2.26353 45.2182 5.45443 44.1L5.45443 15.9C2.26353 14.7818 -0.000110626 11.7545 -0.000110626 8.18182C-0.000110626 6.01186 0.861898 3.93079 2.39629 2.3964C3.93068 0.862011 6.01175 0 8.18171 0C10.3517 0 12.4327 0.862011 13.9671 2.3964C15.5015 3.93079 16.3635 6.01186 16.3635 8.18182Z"
											fill="#001536"
										/>
									</svg>
									<div class="trips-card-cities">
										<p>${elem.departure}</p>
										<p>${elem.arrival}</p>
									</div>
								</div>
								<div class="trips-card-duration">
									<p>Durée</p>
									<p>${elem.durationHours} h ${elem.durationMinutes}</p>
								</div>
							</div>
							<hr />
							<div class="trips-card-append">
								<div class="trips-card-price">
									<h6>Dès</h6>
									<span>
										<h3>${elem.price}</h3>
										
										<h3>€</h3>
									</span>
								</div>
								<button class="btn trips-btn">
									<svg
										width="16"
										height="16"
										viewBox="0 0 16 16"
										fill="none"
										xmlns="http://www.w3.org/2000/svg"
									>
										<path
											d="M0 6.92V8.92H12L6.5 14.42L7.92 15.84L15.84 7.92L7.92 0L6.5 1.42L12 6.92H0Z"
											fill="white"
										/>
									</svg>
								</button>
							</div>
						</div>`;
	$container.appendChild(div1);
	$moreTrips.classList.remove("btn-hidden");
}
let page = 1;
$moreTrips.addEventListener("click", async (e) => {
	const response = await fetch(
		url +
			"?departure=" +
			$departureInput.value +
			"&&arrival=" +
			$arrivalInput.value +
			`&&page=${page++}`,
		{
			method: "GET",
			headers: {
				Authorization: "Bearer 123",
			},
		},
	);
	const result = await response.json();
	for (let i = 0; i < result.length; i++) {
		createCard(result[i]);
		console.log(result);
	}
});

$addTrips.addEventListener("click", () => {
	$dialog.showModal();
});
$createTrip.addEventListener("submit", async (e) => {
	const response = await fetch(url, {
		method: "POST",
		headers: {
			Authorization: "Bearer 123",
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			departure: $createDep.value,
			arrival: $createArv.value,
			durationHours: $createHrs.value,
			durationMinutes: $createMns.value,
			price: $createPrice.value,
		}),
	});
	const result = await response.json();
	console.log(result);
});

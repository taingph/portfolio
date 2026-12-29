/** The thesis is unpublished, so this describes the questions and setup, not findings. */
export const research = {
  title:
    "Decomposing and Reducing the Compounding Error of Kolmogorov–Arnold Networks in Recursive Multi-step Forecasting of Multivariate Time Series",
  subtitle:
    "An empirical study on raw water quality data from the Saigon River",
  url: "https://github.com/taingph/KAN-Recursive-Error-in-Timeseries",
  facts: [
    { label: "Status", value: "Master's thesis, in progress" },
    {
      label: "Data",
      value: "13 water quality variables, daily, Feb 2017 to Dec 2022",
    },
    {
      label: "Forecast range",
      value: "14 days, with rollouts to 30 days for error analysis",
    },
    { label: "Compared with", value: "Persistence, Ridge, VAR, MLP, and GRU" },
  ],
  questions: [
    {
      title: "Where does the extra error come from?",
      detail:
        "Split the error of recursive forecasts into separate sources, such as one-step error and how it propagates from day to day.",
    },
    {
      title: "What reduces it?",
      detail:
        "Test a curvature penalty on the network's learned functions, alongside training directly on multi-day rollouts.",
    },
    {
      title: "How does it compare?",
      detail:
        "Measure each model with the same preprocessing, multiple seeds, and statistical tests at every forecast range.",
    },
  ],
};

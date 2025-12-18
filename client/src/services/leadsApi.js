// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const leadsApi = createApi({
//   reducerPath: "leadsApi",
//   baseQuery: fetchBaseQuery({
//     baseUrl: "http://localhost:3500/leads"
//   }),
//   tagTypes: ["Leads"],
//   endpoints: (builder) => ({

//     getAllLeads: builder.query({
//       query: () => "/getAllLeads",
//       providesTags: ["Leads"]
//     }),

//     addLead: builder.mutation({
//       query: (lead) => ({
//         url: "/addNewLead",
//         method: "POST",
//         body: lead
//       }),
//       invalidatesTags: ["Leads"]
//     }),

//     deleteLead: builder.mutation({
//       query: (PhnNumber) => ({
//         url: `/deleteLead/${PhnNumber}`,
//         method: "DELETE"
//       }),
//       invalidatesTags: ["Leads"]
//     }),

//     addFeedback: builder.mutation({
//       query: ({ PhnNumber, text }) => ({
//         url: `/updateLeadFeedback/${PhnNumber}`,
//         method: "PUT",
//         body: { text }
//       }),
//       invalidatesTags: ["Leads"]
//     })

//   })
// });

// export const {
//   useGetAllLeadsQuery,
//   useAddLeadMutation,
//   useDeleteLeadMutation,
//   useAddFeedbackMutation
// } = leadsApi;

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const leadsApi = createApi({
  reducerPath: "leadsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3500/leads"
  }),
  tagTypes: ["Leads"],
  endpoints: (builder) => ({
    getAllLeads: builder.query({
      query: () => "/getAllLeads",
      providesTags: ["Leads"]
    }),

    addLead: builder.mutation({
      query: (lead) => ({
        url: "/addNewLead",
        method: "POST",
        body: lead
      }),
      invalidatesTags: ["Leads"]
    }),

    updateLead: builder.mutation({
      query: ({ PhnNumber, data }) => ({
        url: `/updateLead/${PhnNumber}`,
        method: "PUT",
        body: data
      }),
      invalidatesTags: ["Leads"]
    }),

    addFeedback: builder.mutation({
      query: ({ PhnNumber, text }) => ({
        url: `/updateLeadFeedback/${PhnNumber}`,
        method: "PUT",
        body: { text }
      }),
      invalidatesTags: ["Leads"]
    }),

    deleteLead: builder.mutation({
      query: (PhnNumber) => ({
        url: `/deleteLead/${PhnNumber}`,
        method: "DELETE"
      }),
      invalidatesTags: ["Leads"]
    })
  })
});

export const {
  useGetAllLeadsQuery,
  useAddLeadMutation,
  useUpdateLeadMutation,
  useAddFeedbackMutation,
  useDeleteLeadMutation
} = leadsApi;

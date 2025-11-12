
import { Vocabulary, VocabularyPaginationSchema } from "@/gql/graphql";
import { DocumentNode, gql } from "@apollo/client"
import { useQuery } from "@apollo/client/react"

const QUERY = gql`
query GetVocabularies {
  getVocabularies {
    data {
      createdAt
      createdBy
      id
      updatedAt
      updatedBy
      vocabulary
    }
    pagination {
      limit
      page
      totalItems
      totalPages
    }
  }
}
`

const useCommonQuery = <T>(query: DocumentNode) => {
  const { data, ...rest } = useQuery(query);
  return {
    ...rest,
    data: Object.values(data ?? {})[0] as T,
  }
}

export const useGetVocabulary = () => {
  return useCommonQuery<VocabularyPaginationSchema>(QUERY);
}

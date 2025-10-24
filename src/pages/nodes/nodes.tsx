import React from 'react'
import { View, Text, Navigator } from '@tarojs/components'
import allNodes from './all_node'
import api from '../../utils/api'

import './nodes.scss'

interface NodeItem {
  full_name: string
  [key: string]: any
}

interface GroupedNodes {
  title: string
  nodes: NodeItem[]
}

declare const allNodes: GroupedNodes[]

const Nodes: React.FC = () => {
  const elements = allNodes.map((group) => {
    return (
      <View key={group.title} className="container">
        <View className="title">
          <Text style={{ marginLeft: '5px' }}>{group.title}</Text>
        </View>
        <View className="nodes">
          {group.nodes.map((node) => {
            return (
              <Navigator
                className="tag"
                url={`/pages/node_detail/node_detail${api.queryString(node)}`}
                key={node.full_name}
              >
                <Text>{node.full_name}</Text>
              </Navigator>
            )
          })}
        </View>
      </View>
    )
  })

  return <View className="node-container">{elements}</View>
}

export default Nodes                   

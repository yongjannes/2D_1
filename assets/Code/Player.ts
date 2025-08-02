import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Player')
export class Player extends Component {


    //旋转节点：

    @property(Node)//导入箭靶组件 
    Target_Node: Node = null

    Angle = 0 //初始旋转角度
    @property
    Angle_Speed = 50 //旋转速度

    start() {

    }

    update(deltaTime: number) {
        if (this.Angle <= -360) { this.Angle = 0 }//角度旋转1圈恢复到0度

        this.Angle -= deltaTime * this.Angle_Speed; //接收旋转角度(帧时间补偿)
        this.Target_Node.angle = this.Angle; //改变旋转角度
    }
}



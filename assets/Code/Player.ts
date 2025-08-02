import { _decorator, Component, Node, Prefab, instantiate, input, Input, tween, Vec3 } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Player')
export class Player extends Component {

    // Prefab预制体就是保存节点配置，在需要的时候随时生成(节点模板)
    // 1，制作箭的预制体
    // 2，导入箭的预制体到脚本
    // 3，把预制体生成为节点 语句：instantiate(预制体对象)
    // 4，设置该节点的父节点(让其显示) 语句：节点.setParent(父节点对象)



    // 监听类型(触摸开始)：Input.EventType.TOUCH_START
    // 平滑移动：tween(节点).to(移动时间, {position: new Vec3(位置坐标)}).start()


    //旋转节点：

    @property(Node)//导入箭靶组件 
    Target_Node: Node = null

    @property(Node)//导入箭的父节点
    Arrow_Top_Node: Node = null

    @property(Prefab)//导入箭的预制体
    Arrow_Prefab: Prefab = null

    Arrow_Node: Node = null//箭的自身节点

    Angle = 0 //初始旋转角度
    @property
    Angle_Speed = 50 //旋转速度



    protected onLoad(): void {
        input.on(Input.EventType.TOUCH_START, this.TOUCH_START, this)
    }

    protected onDestroy(): void {
        input.off(Input.EventType.TOUCH_START, this.TOUCH_START, this)
    }
    TOUCH_START() {//触摸开始执行
        const Arrow_Node = instantiate(this.Arrow_Prefab); //把预制体生成为节点
        Arrow_Node.setParent(this.Arrow_Top_Node); //设置该节点的父节点(让其显示)
        //Arrow_Node.setPosition(0, 128.216, 0); //设置箭的初始位置
        tween(Arrow_Node).to(0.5, { position: new Vec3(0, 128.216, 0) }).start()
    }


    start() {
        // this.Arrow_Node = instantiate(this.Arrow_Prefab); //把预制体生成为节点
        // this.Arrow_Node.setParent(this.Arrow_Top_Node); //设置该节点的父节点(让其显示)

    }

    update(deltaTime: number) {
        if (this.Angle <= -360) { this.Angle = 0 }//角度旋转1圈恢复到0度

        this.Angle -= deltaTime * this.Angle_Speed; //接收旋转角度(帧时间补偿)
        this.Target_Node.angle = this.Angle; //改变旋转角度
    }
}


